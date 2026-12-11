import type { Project } from "@/content/projects";

/** Text-only project card, shared by Home ("Recent Work") and /projects. No images. */
const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const hasTags = project.technologies.length > 0;

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0054a0]/30 hover:shadow-xl md:p-9">
      {/* Accent bar grows on hover */}
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-[#0054a0] to-sky-400 transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <span
        className="select-none text-6xl font-bold leading-none text-[#0054a0]/15 transition-colors duration-300 group-hover:text-[#0054a0]/30 md:text-7xl"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="mt-5 text-2xl font-bold leading-tight text-[#0c1227] md:text-3xl">
        {project.title}
      </h3>

      {project.description && (
        <p className="mt-4 leading-relaxed text-slate-600">
          {project.description}
        </p>
      )}

      {hasTags && (
        <ul
          className="mt-auto flex flex-wrap gap-2 pt-7"
          aria-label={`${project.title} technologies`}
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full bg-[#0054a0]/8 px-3 py-1 text-xs font-semibold text-[#0054a0]"
            >
              {technology}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

export default ProjectCard;
