import pandas as pd
from app.services.data_loader import get_balance
from app.models.schemas import AccountNode, BalanceSummary, BalanceSummaryItem, MovementItem
from app.config import ACTIVO_CORRIENTE_LEVELS, PASIVO_CORRIENTE_LEVELS


def get_summary() -> BalanceSummary:
    df = get_balance()

    def total(mask: pd.Series) -> float:
        return float(df.loc[mask, "SaldoFinalDet"].sum())

    activo_mask = df["CodCuentaNivel1"] == "1 ACTIVO"
    pasivo_mask = df["CodCuentaNivel1"] == "2 PASIVO"
    patrim_mask = df["CodCuentaNivel1"] == "3 PATRIMONIO"

    activo_corriente = total(
        activo_mask & df["CodCuentaNivel2"].isin(ACTIVO_CORRIENTE_LEVELS)
    )
    activo_total = total(activo_mask)
    activo_no_corriente = activo_total - activo_corriente

    pasivo_corriente = total(
        pasivo_mask & df["CodCuentaNivel2"].isin(PASIVO_CORRIENTE_LEVELS)
    )

    items = []
    grp = (
        df.groupby(["CodCuentaNivel1", "CodCuentaNivel2"])[
            ["SaldoFinalDet", "TotalDebitosDet", "TotalCreditosDet"]
        ]
        .sum()
        .reset_index()
    )
    for _, row in grp.iterrows():
        items.append(
            BalanceSummaryItem(
                nivel1=row["CodCuentaNivel1"],
                nivel2=row["CodCuentaNivel2"],
                saldo_final=float(row["SaldoFinalDet"]),
                debitos=float(row["TotalDebitosDet"]),
                creditos=float(row["TotalCreditosDet"]),
            )
        )

    return BalanceSummary(
        activo_total=activo_total,
        pasivo_total=total(pasivo_mask),
        patrimonio_total=total(patrim_mask),
        activo_corriente=activo_corriente,
        activo_no_corriente=activo_no_corriente,
        pasivo_corriente=pasivo_corriente,
        items=items,
    )


def _build_node(df: pd.DataFrame, level_cols: list[str], idx: int) -> list[AccountNode]:
    if idx >= len(level_cols):
        return []

    col = level_cols[idx]
    nodes = []

    for code, group in df.groupby(col, sort=False):
        if not code or code == "0":
            continue

        children: list[AccountNode] = []
        if idx < len(level_cols) - 1:
            children = _build_node(group, level_cols, idx + 1)
        else:
            for _, row in group.iterrows():
                tercero = str(row.get("Cuenta o Tercero", "")).strip()
                if not tercero:
                    continue
                children.append(
                    AccountNode(
                        code=tercero,
                        label=tercero,
                        saldo_inicial=float(row["SaldoInicialDet"]),
                        debitos=float(row["TotalDebitosDet"]),
                        creditos=float(row["TotalCreditosDet"]),
                        saldo_final=float(row["SaldoFinalDet"]),
                    )
                )

        nodes.append(
            AccountNode(
                code=str(code),
                label=str(code),
                saldo_inicial=float(group["SaldoInicialDet"].sum()),
                debitos=float(group["TotalDebitosDet"].sum()),
                creditos=float(group["TotalCreditosDet"].sum()),
                saldo_final=float(group["SaldoFinalDet"].sum()),
                children=children,
            )
        )
    return nodes


def get_account_tree() -> list[AccountNode]:
    df = get_balance()
    level_cols = [
        "CodCuentaNivel1",
        "CodCuentaNivel2",
        "CodCuentaNivel3",
        "CodCuentaNivel4",
        "CodCuentaNivel5",
    ]
    return _build_node(df, level_cols, 0)


def get_top_movements(limit: int = 20) -> list[MovementItem]:
    df = get_balance()
    movable = df[df["TotalDebitosDet"] > 0].copy()
    grp = (
        movable.groupby(["Cuenta o Tercero", "CodCuentaNivel2"])[
            ["TotalDebitosDet", "TotalCreditosDet", "SaldoFinalDet"]
        ]
        .sum()
        .reset_index()
    )
    grp = grp.sort_values("TotalDebitosDet", ascending=False).head(limit)
    return [
        MovementItem(
            cuenta=row["Cuenta o Tercero"],
            nivel2=row["CodCuentaNivel2"],
            debitos=float(row["TotalDebitosDet"]),
            creditos=float(row["TotalCreditosDet"]),
            saldo_final=float(row["SaldoFinalDet"]),
        )
        for _, row in grp.iterrows()
    ]
