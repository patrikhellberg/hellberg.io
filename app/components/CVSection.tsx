import AnchorHeader from '~/components/AnchorHeader'
import { cvLink } from '~/utils/config'
import { h1, h2, h3 } from '~/utils/sharedStyles'
import { periodString } from '~/utils/date'
import { employmentPeriod } from '~/utils/experience'
import { education, experiences } from '~/utils/cvData'
import { Check } from 'lucide-react'
import type { Experience } from '~/types'

const ExperienceCard = ({ experience }: { experience: Experience }) => {
  const { company, description, roles, skills } = experience
  const [newestRole] = roles
  const hasSeveralRoles = roles.length > 1

  return (
    <div className="border border-gray-400 p-4 rounded mb-4">
      <h3 className={h3}>
        {hasSeveralRoles ? company : `${newestRole.title} - ${company}`}
      </h3>
      <p className="text-gray-600">{employmentPeriod(experience)}</p>
      <p className="mb-4 mt-2">{description}</p>
      {hasSeveralRoles ? (
        <RoleTimeline roles={roles} />
      ) : (
        newestRole.description && (
          <p className="mb-4">{newestRole.description}</p>
        )
      )}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="flex gap-px items-center text-sm">
            <Check width={12} />
            {skill}
          </span>
        ))}
      </div>
      {/* <p className='italic mt-4'>References provided on request</p> */}
    </div>
  )
}

const RoleTimeline = ({ roles }: Pick<Experience, 'roles'>) => (
  <ol className="mb-4">
    {roles.map((role) => {
      const period = periodString(role.start, role.end)
      return (
        <li
          key={`${role.title}_${period}`}
          className="group relative pl-6 pb-4 last:pb-0"
        >
          {/* Runs from this role's dot to the next one's */}
          <span className="absolute left-1 top-3 h-full w-0.5 bg-gray-400 group-last:hidden" />
          <span className="absolute left-0 top-[7px] size-2.5 rounded-full bg-gray-400" />
          <h4 className="font-medium">{role.title}</h4>
          <p className="text-sm text-gray-600">{period}</p>
          {role.description && <p className="mt-1">{role.description}</p>}
        </li>
      )
    })}
  </ol>
)

const CVSection = () => {
  return (
    <div className="mb-16">
      <div className="flex items-end mb-4">
        <AnchorHeader id="cv" text="CV" classes={`${h1}`} />
        <a
          href={cvLink}
          target="_blank"
          rel="noopener noreferrer"
          className="underline ml-2"
        >
          View as PDF
        </a>
      </div>
      <h2 className={`${h2} mb-2`}>Experience</h2>
      {experiences.map((experience) => (
        <ExperienceCard
          key={`${experience.company}_${employmentPeriod(experience)}`}
          experience={experience}
        />
      ))}
      <h2 className={`${h2} mb-2`}>Education</h2>
      {education.map((edu) => (
        <div
          key={edu.title}
          className="border border-gray-400 p-4 rounded mb-4"
        >
          <h3 className={h3}>{edu.title}</h3>
          <p className="text-gray-600">
            {edu.institution} - {edu.year}
          </p>
          <p className="mb-4 mt-2">{edu.description}</p>
          <div className="flex flex-wrap gap-2">
            {edu.skills?.map((skill) => (
              <span
                key={`skill_${skill}_${edu.title}`}
                className="flex gap-1 items-center"
              >
                <Check width={16} />
                {skill}
              </span>
            ))}
          </div>
          {/* <p className='italic'>Certification provided on request</p> */}
        </div>
      ))}
    </div>
  )
}

export default CVSection
