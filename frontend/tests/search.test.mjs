import assert from "node:assert/strict";
import test from "node:test";
import { getProjects } from "../src/content/projects.ts";
import { searchContent } from "../src/content/search.ts";
import { getEngineering } from "../src/content/site.ts";

test("busca títulos, tags e texto sem depender de acentos ou caixa", () => {
  assert(searchContent("ARQUITETURA").some(entry => entry.kind === "engineering"));
  assert(searchContent("centavos").some(entry => entry.title === "Home Expense Control"));
  assert(searchContent("autenticacao").some(entry => entry.title === "Kanban Realtime"));
});
test("busca inglesa usa texto traduzido e URLs inglesas", () => {
  const results = searchContent("integer cents", "project", "en");
  assert.equal(results.length, 1);
  assert.equal(results[0].href, "/en/work/home-expense-control");
  assert(searchContent("infrastructure", "career", "en").some(entry => entry.href === "/en/resume#devops"));
  assert.equal(searchContent("centavos", undefined, "en").length, 0);
});
test("consulta vazia, múltiplos termos e filtros", () => {
  assert.deepEqual(searchContent("  "), []);
  assert(searchContent("React", "project").every(entry => entry.kind === "project"));
  assert.deepEqual(searchContent("integer cents", "career", "en"), []);
  assert.deepEqual(searchContent("React palavra-inexistente"), []);
});
test("smash-or-pass preserva autoria em equipe", () => {
  for (const locale of ["pt", "en"]) {
    const project = getProjects(locale).find(item => item.slug === "smash-or-pass");
    assert.equal(project.slug, "smash-or-pass");
    assert(project.team.includes("Samyra"));
    assert.equal(project.repository, "https://github.com/ArthurViniNunes/smash-or-pass/");
    assert(searchContent(locale === "pt" ? "receitas" : "recipes", "project", locale).some(entry => entry.title === "Smash or Pass"));
  }
});
test("Ryogan abre a vitrine com rota histórica, fontes e tradução", () => {
  const [project] = getProjects();
  const english = getProjects("en")[0];
  const [engineering] = getEngineering();
  assert.equal(project.slug, "judo-exam-platform");
  assert.equal(project.title, "Ryogan");
  assert.equal(english.slug, project.slug);
  assert.equal(english.title, project.title);
  assert.equal(engineering.slug, "judo-modular-edge");
  assert(engineering.adrUrl.includes("003-monolito-modular.md"));
  assert.equal(project.imageSource, "production");
  assert.equal(project.demo, "https://ryogan.pages.dev/");
  assert(searchContent("Ryogan", "project", "en").some(entry => entry.href === "/en/work/judo-exam-platform"));
  assert(project.engineering.some(item => item.includes("Cloudflare Workers")));
  assert.equal(project.architecture.decisions.length, 4);
  assert(project.architecture.decisions.some(item => item.href.includes("003-monolito-modular.md")));
  assert(english.solution.includes("kata scoring"));
  assert(english.architecture.decisions.some(item => item.title.includes("modular monolith")));
  assert(searchContent("exames de judô", "project").some(entry => entry.href === "/work/judo-exam-platform"));
  assert(searchContent("monólito modular", "project").some(entry => entry.href === "/work/judo-exam-platform"));
  assert(searchContent("RBAC", "project", "en").some(entry => entry.href === "/en/work/judo-exam-platform"));
});
test("projetos e estudos recentes entram na busca nos dois idiomas", () => {
  const projectSlugs = ["year-in-code", "dona-sobrancelha", "quadrafacil", "open-cv-template"];
  for (const locale of ["pt", "en"]) {
    const prefix = locale === "en" ? "/en" : "";
    for (const slug of projectSlugs) {
      const project = getProjects(locale).find(item => item.slug === slug);
      assert(project);
      assert(searchContent(project.title, "project", locale).some(entry => entry.href === `${prefix}/work/${slug}`));
    }
    const query = locale === "pt" ? "busca em largura" : "breadth-first search";
    assert(searchContent(query, "learning", locale).some(entry => entry.href === `${prefix}/learning#entendendo-algoritmos`));
  }
});
test("Kanban e Plateia refletem o escopo verificável dos repositórios", () => {
  const kanban = getProjects().find(project => project.slug === "kanban-realtime");
  assert(kanban.engineering.some(item => item.includes("Socket.IO")));
  assert(kanban.result.includes("colaboração em tempo real"));
  assert(getProjects("en").find(project => project.slug === "kanban-realtime").result.includes("real-time"));
  const plateia = getProjects().find(project => project.slug === "plateia-ingressos");
  assert.equal(plateia.status, "documentado");
  assert.equal(plateia.repository, "https://github.com/ArthurViniNunes/plateia");
  assert(plateia.result.includes("pagamento simulado"));
});
