"""Logo de Langoustine Hotels (SVG original)."""
import math


def logo(taille,ident,c='#FFFFFF',o='#E3C58C'):
    """Emblème : langoustine stylisée dans un sceau."""
    cut=''.join(f"<line x1='60' y1='58' x2='{60+48*math.cos(math.radians(a)):.1f}' y2='{58+48*math.sin(math.radians(a)):.1f}' stroke='#000' stroke-width='2.6'/>" for a in (-8,22,52,82,112,142))
    return f"""<svg class='logo' width='{taille}' height='{taille}' viewBox='0 0 120 120' fill='none' stroke-linecap='round' stroke-linejoin='round'><mask id='{ident}'><rect width='120' height='120' fill='#fff' stroke='none'/>{cut}</mask>
<circle cx='60' cy='60' r='56' stroke-width='1.8' stroke='{c}'/><circle cx='60' cy='60' r='51.5' stroke-width='.8' stroke='{o}'/>
<path d='M52 27 C80 24 94 44 88 66 C82 87 56 94 36 77 C52 84 67 78 71 63 C74 51 68 43 58 40 C53 38 48 34 45 30 Z' fill='{c}' mask='url(#{ident})'/>
<path d='M36 77 C28 77 23 73 21 66 C27 67 31 69 34 73 C31 68 31 63 33 58 C38 63 40 70 36 77Z' fill='{o}'/>
<path d='M48 29 C40 22 31 21 23 26 M47 32 C38 29 31 32 27 39' stroke='{o}' stroke-width='1.8'/>
<path d='M63 45 C58 50 52 52 46 51' stroke='{c}' stroke-width='3'/><path d='M47 51 C40 55 34 52 33 46 C37 48 40 48 42 46 C41 43 42 40 45 38 C50 42 51 47 47 51Z' fill='{c}'/><circle cx='59' cy='32' r='1.900' fill='{o}'/></svg>"""
