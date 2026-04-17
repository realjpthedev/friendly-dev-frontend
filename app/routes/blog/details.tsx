import ReactMarkdown from "react-markdown";
import type { Route } from "./+types/details";
import type { PostMeta } from "~/types";
import { Link } from "react-router";

export async function loader({ request, params }: Route.LoaderArgs) {
	const { slug } = params;

	const url = new URL("/posts-meta.json", request.url);
	const res = await fetch(url.href);

	if (!res.ok) throw new Error("Failed to fetch data");

	const data = await res.json();

	const postMeta = data.find((post: PostMeta) => post.slug === slug);

	if (!postMeta) throw new Response("Not Found", { status: 404 });

	// Dynamically import raw markdown
	const markdown = await import(`../../posts/${slug}.md?raw`);

	return {
		postMeta,
		markdown: markdown.default,
	};
}

type BlogPostDetailsPageProps = {
	loaderData: {
		postMeta: PostMeta;
		markdown: string;
	};
};

const BlogPostDetailsPage = ({ loaderData }: BlogPostDetailsPageProps) => {
	const { postMeta, markdown } = loaderData;

	return (
		<div className="max-w-3xl mx-auto px-6 py-12 bg-gray-900 rounded-lg">
			<h1 className="text-3xl font-bold text-blue-400 mb-2">
				{postMeta.title}
			</h1>
			<p className="text-sm text-gray-400 mb-6">
				{new Date(postMeta.date).toLocaleDateString()}
			</p>
			<div className="max-w-none mb-12 text-gray-100 prose prose-invert">
				<ReactMarkdown>{markdown}</ReactMarkdown>
			</div>
			<Link
				className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
				to="/blog"
			>
				← Back To Posts
			</Link>
		</div>
	);
};

export default BlogPostDetailsPage;
