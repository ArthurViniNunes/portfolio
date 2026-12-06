import type { Locale } from "./locale.ts";

const algorithms = {
	id: "entendendo-algoritmos",
	url: "https://github.com/ArthurViniNunes/entendendo_algoritmos",
};

const studies = {
	pt: [
		{
			...algorithms,
			title: "Entendendo Algoritmos",
			summary:
				"Caderno de estudos em andamento a partir do livro de Aditya Y. Bhargava. Cada capítulo reúne explicações, análise de complexidade e exercícios em TypeScript.",
			topics:
				"Os capítulos publicados vão de busca binária e ordenação por seleção até recursão, quicksort, tabelas hash e busca em largura em grafos.",
		},
	],
	en: [
		{
			...algorithms,
			title: "Entendendo Algoritmos",
			summary:
				"An ongoing study notebook in Portuguese based on Aditya Y. Bhargava's Grokking Algorithms. Each chapter brings together explanations, complexity analysis and TypeScript exercises.",
			topics:
				"The published chapters cover binary search, selection sort, recursion, quicksort, hash tables and breadth-first search in graphs.",
		},
	],
};

export function getStudies(locale: Locale) {
	return studies[locale];
}
