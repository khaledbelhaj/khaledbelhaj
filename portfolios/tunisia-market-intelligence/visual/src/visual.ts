"use strict";
import powerbi from "powerbi-visuals-api";
import * as d3 from "d3";
import "./../style/visual.less";

import IVisual = powerbi.extensibility.visual.IVisual;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;

type Row = Record<string, string | number | null>;
interface Answer { reponse: string; route: string; dax: string[]; lignes: Row[]; trace_id: string; bloque?: boolean }

const SUGGESTIONS = ["Classement 2025", "Prévision 2027 pour Délice", "Part de marché en 2024", "ما هو ترتيب الشركات في 2025؟"];
const VALUE_KEYS = ["ca_dt", "part_pct", "prevision_2027_dt", "interet_0_100"];
const LABEL_KEYS = ["entreprise", "trimestre", "mois_label"];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string, parent?: HTMLElement) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
}

export class Visual implements IVisual {
    private url = "http://localhost:8000";
    private log: HTMLElement;
    private input: HTMLInputElement;
    private root: HTMLElement;
    private open = false;

    constructor(options: VisualConstructorOptions) {
        // Mode compact (pages du rapport) : pastille « Ask AI » qui ouvre un panneau. Mode plein (page Ask AI) : panneau fixe.
        this.root = el("div", "wrap collapsed", undefined, options.element);
        const pill = el("button", "pill", "✦  Ask AI", this.root);
        pill.onclick = () => this.toggle(true);
        const root = el("div", "ask", undefined, this.root);
        const head = el("div", "head", undefined, root);
        el("span", "spark", "✦", head);
        el("span", "title", "Ask AI", head);
        el("span", "sub", "بالعربي أو بالفرنسية · données du modèle uniquement", head);
        el("button", "close", "✕", head).onclick = () => this.toggle(false);

        const chips = el("div", "chips", undefined, root);
        SUGGESTIONS.forEach(s => { el("button", "chip", s, chips).onclick = () => this.ask(s); });

        this.log = el("div", "log", undefined, root);
        el("div", "hint", "Posez une question sur le CA, le classement, les parts ou les prévisions 2027 des 5 sociétés.", this.log);

        const bar = el("div", "bar", undefined, root);
        this.input = el("input", "q", undefined, bar) as HTMLInputElement;
        this.input.placeholder = "Votre question… / سؤالك…";
        this.input.dir = "auto";
        this.input.onkeydown = e => { if (e.key === "Enter") this.ask(this.input.value); };
        el("button", "send", "➤", bar).onclick = () => this.ask(this.input.value);
    }

    private toggle(open: boolean) {
        this.open = open;
        this.root.classList.toggle("collapsed", !open);
        if (open) this.input.focus();
    }

    public update(options: VisualUpdateOptions) {
        const full = options.viewport.width > 600;  // grande zone = page dédiée, toujours ouverte
        this.root.classList.toggle("full", full);
        this.root.classList.toggle("collapsed", !full && !this.open);
        const obj = options.dataViews?.[0]?.metadata?.objects;
        const u = obj?.api?.url as string | undefined;
        this.url = (u && u.trim()) || "http://localhost:8000";
    }

    private async ask(q: string) {
        q = (q || "").trim();
        if (!q) return;
        this.input.value = "";
        el("div", "me", q, this.log).dir = "auto";
        const card = el("div", "card wait", "…", this.log);
        this.log.scrollTop = this.log.scrollHeight;
        try {
            const r = await fetch(this.url.replace(/\/$/, "") + "/ask", {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q })
            });
            this.render(card, await r.json() as Answer);
        } catch {
            card.className = "card err";
            card.textContent = `API injoignable (${this.url}). Lancez : uvicorn backend.app:app`;
        }
        this.log.scrollTop = this.log.scrollHeight;
    }

    private render(card: HTMLElement, a: Answer) {
        card.className = "card" + (a.bloque ? " err" : "");
        card.textContent = "";
        el("div", "badge", a.route === "router" ? "réponse directe" : a.route === "llm" ? "IA + DAX" : a.route, card);
        el("div", "txt", a.reponse, card).dir = "auto";
        this.chart(card, a.lignes || []);
        if (a.dax?.length) {
            const det = el("details", "dax", undefined, card);
            el("summary", undefined, `DAX exécuté (${a.dax.length})`, det);
            el("pre", undefined, a.dax.join("\n\n"), det);
        }
        el("div", "trace", `${(a.lignes || []).length} ligne(s) · trace ${a.trace_id}`, card);
    }

    private chart(card: HTMLElement, rows: Row[]) {
        if (rows.length < 2) return;
        const vk = VALUE_KEYS.find(k => rows.some(r => typeof r[k] === "number"));
        const lk = LABEL_KEYS.find(k => rows.some(r => typeof r[k] === "string"));
        if (!vk || !lk) return;
        const data = rows.filter(r => typeof r[vk] === "number").slice(0, 12);
        const w = 300, bh = 18, h = data.length * (bh + 4);
        const x = d3.scaleLinear().domain([0, d3.max(data, d => d[vk] as number) || 1]).range([0, w - 150]);
        const fmt = (v: number) => vk.endsWith("_dt") ? `${(v / 1e6).toFixed(1)} M` : v.toFixed(1);
        const svg = d3.select(card).append("svg").attr("class", "mini").attr("viewBox", `0 0 ${w} ${h}`);
        const g = svg.selectAll("g").data(data).enter().append("g").attr("transform", (_, i) => `translate(0,${i * (bh + 4)})`);
        g.append("text").attr("x", 0).attr("y", bh - 5).attr("class", "lbl").text(d => String(d[lk]).slice(0, 16));
        g.append("rect").attr("x", 100).attr("height", bh).attr("rx", 4)
            .attr("width", d => Math.max(2, x(d[vk] as number))).attr("class", (_, i) => i === 0 ? "b1" : "b");
        g.append("text").attr("x", d => 104 + x(d[vk] as number)).attr("y", bh - 5).attr("class", "val").text(d => fmt(d[vk] as number));
    }

    public getFormattingModel(): powerbi.visuals.FormattingModel {
        return {
            cards: [{
                displayName: "Ask AI", uid: "api_card",
                groups: [{
                    displayName: "API", uid: "api_group",
                    slices: [{
                        uid: "api_url", displayName: "URL de l'API",
                        control: {
                            type: powerbi.visuals.FormattingComponent.TextInput,
                            properties: { descriptor: { objectName: "api", propertyName: "url" }, value: this.url, placeholder: "http://localhost:8000" }
                        }
                    }]
                }]
            }]
        };
    }
}
