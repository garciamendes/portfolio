import { ArrowSquareOut } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { useTranslation } from '../../hooks/useTranslation'
import { PROJECTS } from './constants'

export const ProjectsSection = () => {
  const { gettext } = useTranslation()

  return (
    <div className="flex flex-col w-full mt-8 gap-8">
      <div className="flex items-center gap-2 w-full">
        <div className="flex-1 flex lg:hidden border-t border-black"></div>
        <h2 className="text-3xl font-bold whitespace-nowrap">
          {gettext('projects.title')}
        </h2>
        <div className="flex-1 border-t border-black"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6">
        {PROJECTS.map(({ key, name, link, icon: Icon }, index) => {
          return (
            <div
              key={index}
              className="group flex flex-col gap-4 p-6 border-2 border-black rounded-b-sm hover:bg-black hover:text-white transition-all duration-500"
            >
              <div className="flex items-center gap-3">
                <Icon size={28} />
                <h3 className="text-xl font-bold">{name}</h3>
              </div>

              <p className="text-zinc-500 group-hover:text-zinc-300 flex-1 transition-colors duration-500">
                {gettext(`projects.${key}.description`)}
              </p>

              <motion.a
                href={link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 cursor-pointer border-2 border-black group-hover:border-white py-2 rounded-sm font-semibold"
              >
                {gettext('projects.visit')}
                <ArrowSquareOut size={20} />
              </motion.a>
            </div>
          )
        })}
      </div>
    </div>
  )
}
