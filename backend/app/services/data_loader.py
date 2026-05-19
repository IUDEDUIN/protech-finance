import pandas as pd
from functools import lru_cache
from pathlib import Path
from app.config import BALANCE_FILE, GYP_FILE, BALANCE_SHEET, GYP_SHEET

_balance_df: pd.DataFrame | None = None
_gyp_df: pd.DataFrame | None = None


def _load_balance_from(path: Path) -> pd.DataFrame:
    df = pd.read_excel(path, sheet_name=BALANCE_SHEET, engine="openpyxl")
    numeric_cols = ["SaldoInicialDet", "TotalDebitosDet", "TotalCreditosDet", "SaldoFinalDet"]
    for col in numeric_cols:
        df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)
    str_cols = ["CodCuentaNivel1", "CodCuentaNivel2", "CodCuentaNivel3",
                "CodCuentaNivel4", "CodCuentaNivel5", "Cuenta o Tercero"]
    for col in str_cols:
        df[col] = df[col].fillna("").astype(str).str.strip()
    return df


def _load_gyp_from(path: Path) -> pd.DataFrame:
    df = pd.read_excel(path, sheet_name=GYP_SHEET, engine="openpyxl")
    numeric_cols = ["Texto120", "Texto122", "Texto123", "Texto132", "Texto176",
                    "TotalCodNivel4", "TotalCodNivel5", "Mar", "Expr1014"]
    for col in numeric_cols:
        df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0)
    str_cols = ["NombreCuentaNivel1", "NombreCuentaNivel2", "NombreCuentaNivel3",
                "NombreCuentaNivel4", "NombreCuentaNivel5", "Cuenta Tercero"]
    for col in str_cols:
        df[col] = df[col].fillna("").astype(str).str.strip()
    return df


def get_balance() -> pd.DataFrame:
    global _balance_df
    if _balance_df is None:
        if not BALANCE_FILE.exists():
            raise FileNotFoundError(
                "Archivo Balance de Prueba no encontrado. "
                "Use el endpoint POST /api/balance/upload para cargarlo."
            )
        _balance_df = _load_balance_from(BALANCE_FILE)
    return _balance_df


def get_gyp() -> pd.DataFrame:
    global _gyp_df
    if _gyp_df is None:
        if not GYP_FILE.exists():
            raise FileNotFoundError(
                "Archivo Estado G&P no encontrado. "
                "Use el endpoint POST /api/gyp/upload para cargarlo."
            )
        _gyp_df = _load_gyp_from(GYP_FILE)
    return _gyp_df


def reload_balance(path: Path) -> pd.DataFrame:
    global _balance_df
    _balance_df = _load_balance_from(path)
    return _balance_df


def reload_gyp(path: Path) -> pd.DataFrame:
    global _gyp_df
    _gyp_df = _load_gyp_from(path)
    return _gyp_df
