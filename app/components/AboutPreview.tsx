import { Link } from "react-router";

const AboutPreview = () => {
	return (
		<section className="mt-12 p-10 flex flex-col items-center gap-8 bg-gray-900 md:flex-row rounded-lg">
			<img
				src="/images/profile.jpg"
				alt="profile"
				className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
			/>
			<div>
				<h2 className="text-2xl font-bold text-white mb-2">👋 About Me</h2>
				<p className="text-gray-200 mb-4 max-w-4xl">
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vero commodi
					praesentium dolorum, sit ad autem labore reiciendis! Nisi tempore
					commodi, et iure dolore dolor, dicta quaerat dolores, deserunt libero
					excepturi.
				</p>
				<Link
					to="/about"
					className="inline-block text-blue-400 hover:underline text-sm"
				>
					Learn More About Me
				</Link>
				"
			</div>
		</section>
	);
};

export default AboutPreview;
