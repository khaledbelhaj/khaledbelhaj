"""Démo : lance le serveur MCP en stdio, liste les outils et en appelle 2."""
import asyncio, sys
from pathlib import Path

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

SERVER = Path(__file__).with_name("server.py")


async def main():
    params = StdioServerParameters(command=sys.executable, args=[str(SERVER)])
    async with stdio_client(params) as (r, w), ClientSession(r, w) as s:
        await s.initialize()
        print("Outils :", [t.name for t in (await s.list_tools()).tools])
        for name, args in [("classement", {"annee": 2025}), ("prevision_2027", {"entreprise": "SFBT"})]:
            res = await s.call_tool(name, args)
            print(f"\n== {name} {args}\n{res.content[0].text[:600]}")


asyncio.run(main())
