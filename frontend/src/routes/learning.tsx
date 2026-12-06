import { PageIntro } from "../components/ui";
import { getStudies } from "../content/learning";
import { getNeetcodeTopics, neetcode } from "../content/neetcode";
import { pageMeta, useCopy, useLocale } from "../i18n";
export const meta = (args: Parameters<typeof pageMeta>[1]) =>
	pageMeta("learning", args);
export default function Learning() {
	const c = useCopy();
	const locale = useLocale();
	const studies = getStudies(locale);
	const topics = getNeetcodeTopics(locale);
	return (
		<div className="shell page-wrap">
			<PageIntro
				eyebrow={c.nav.learning}
				title={c.learning.title}
				description={c.learning.description}
			/>
			<div className="index-list">
				{studies.map((study) => (
					<article id={study.id} key={study.id}>
						<div>
							<h2>{study.title}</h2>
							<p>{study.summary}</p>
							<p>{study.topics}</p>
						</div>
						<a className="text-link" href={study.url}>
							{c.learning.action}
						</a>
					</article>
				))}
			</div>
			<section
				className="learning-series"
				id={neetcode.id}
				aria-labelledby="neetcode-title"
			>
				<header>
					<h2 id="neetcode-title">{neetcode.title[locale]}</h2>
					<p>{c.learning.seriesDescription}</p>
					<div className="learning-links">
						<a className="text-link" href={neetcode.introduction}>
							{c.learning.seriesIntro}
						</a>
						<a className="text-link" href={neetcode.repository}>
							{c.learning.codeRepository}
						</a>
					</div>
				</header>
				<nav className="learning-topics" aria-label={c.learning.topics}>
					<ul>
						{topics.map((topic) => (
							<li key={topic.id}>
								<a href={`#${topic.id}`}>{topic.title}</a>
							</li>
						))}
					</ul>
				</nav>
				{topics.map((topic) => (
					<section
						className="learning-topic"
						key={topic.id}
						id={topic.id}
						aria-labelledby={`${topic.id}-title`}
					>
						<h3 id={`${topic.id}-title`}>{topic.title}</h3>
						<ul className="learning-exercises">
							{topic.exercises.map((exercise) => (
								<li key={exercise.id} id={exercise.id}>
									<h4>{exercise.title}</h4>
									<p>{exercise.summary}</p>
									<div className="learning-links">
										<a
											className="text-link"
											href={exercise.post}
											aria-label={`${c.learning.readPost} (${exercise.title})`}
										>
											{c.learning.readPost}
										</a>
										<a
											className="text-link"
											href={exercise.code}
											aria-label={`${c.learning.readCode} (${exercise.title})`}
										>
											{c.learning.readCode}
										</a>
									</div>
								</li>
							))}
						</ul>
					</section>
				))}
			</section>
		</div>
	);
}
