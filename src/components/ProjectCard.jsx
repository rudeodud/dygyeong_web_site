const ProjectCard = ({ project, index }) => {
    const number = String(index + 1).padStart(2, '0')

    return (
        <article>
            <div className="project-number">{number}</div>
            <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
            </div>
            <span className="project-status">{project.status}</span>
        </article>
    )
}

export default ProjectCard
