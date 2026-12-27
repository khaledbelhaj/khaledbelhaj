"""Serveur MCP Tunisia Market Intelligence : expose les 6 outils DAX (backend/dax_tools.py) en stdio.
Power BI Desktop doit avoir pbip/TunisiaMarket.pbip ouvert."""
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent.parent))  # à la fin : le paquet `mcp` installé reste prioritaire
from mcp.server.mcpserver import MCPServer  # noqa: E402
from backend import dax_tools as T  # noqa: E402

srv = MCPServer(
    name="tunisia-market-intelligence",
    instructions="Données de 5 sociétés cotées à la BVMT (SFBT, Délice Holding, Poulina Group Holding, Land'Or, "
                 "Carthage Cement) : CA trimestriels publiés 2021T1-2026T2 (en DT), prévisions 2027, Google Trends. "
                 "N'utilise que les chiffres renvoyés par les outils ; signale les trimestres non publiés.")


@srv.tool()
def ca_entreprise(entreprise: str, annee: int) -> dict:
    """CA annuel (DT) d'une entreprise et variation % vs l'année précédente."""
    return T.ca_entreprise(entreprise, annee)


@srv.tool()
def classement(annee: int, trimestre: int | None = None) -> dict:
    """Classement des entreprises par CA pour une année (ou un trimestre 1-4)."""
    return T.classement(annee, trimestre)


@srv.tool()
def evolution(entreprise: str, debut: str, fin: str) -> dict:
    """Série trimestrielle du CA, ex. debut='2023T1', fin='2025T4'."""
    return T.evolution(entreprise, debut, fin)


@srv.tool()
def part_marche(annee: int) -> dict:
    """Part (%) de chaque entreprise dans le CA total du panel pour une année."""
    return T.part_marche(annee)


@srv.tool()
def prevision_2027(entreprise: str) -> dict:
    """Prévision 2027 (DT), CA 2025, croissance prévue et MAPE du backtest."""
    return T.prevision_2027(entreprise)


@srv.tool()
def tendance_recherche(entreprise: str, mois_debut: str, mois_fin: str) -> dict:
    """Intérêt Google Trends Tunisie (0-100) par mois, ex. '2024-01' à '2024-12'."""
    return T.tendance_recherche(entreprise, mois_debut, mois_fin)


if __name__ == "__main__":
    srv.run("stdio")
