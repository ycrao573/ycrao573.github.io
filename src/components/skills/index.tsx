import React, { useEffect, useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useI18n } from '@/locale';
import { api, type Skill } from '@/services/api';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { resolveSkillIcon } from './skill-icons';

type SkillCategory = Skill['category'];

const SKILL_GROUP_ORDER: SkillCategory[] = [
  'ai',
  'frontend',
  'backend',
  'mobile',
  'cloudDevOps',
  'monitoring',
  'languages',
];

const SECTION_CLASS =
  'flex scroll-mt-20 flex-col items-center px-[clamp(16px,4vw,32px)] py-[clamp(56px,8vw,128px)]';
const TITLE_CLASS = 'mb-[clamp(20px,4vw,48px)] text-center text-2xl font-semibold';

const SkillTile: React.FC<{ skill: Skill }> = ({ skill }) => {
  const Icon = resolveSkillIcon(skill);
  const label = skill.proficiency ? `${skill.title} - ${skill.proficiency}` : skill.title;

  const tile = (
    <span
      className={cn(
        'relative flex h-12 items-center justify-center rounded-xl border bg-muted/40 text-foreground/70 transition-colors group-hover/skill:border-foreground/30 group-hover/skill:bg-muted group-hover/skill:text-foreground group-focus-visible/skill:border-foreground/30 group-focus-visible/skill:text-foreground',
        Icon ? 'w-12' : 'px-3 text-sm font-medium',
      )}
    >
      {Icon ? (
        <>
          <Icon className="size-6" aria-hidden="true" />
          <span className="sr-only">{skill.title}</span>
        </>
      ) : (
        skill.title
      )}
      {skill.jumpUrl && (
        <BadgeCheck
          className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-background text-primary"
          aria-hidden="true"
        />
      )}
    </span>
  );

  const tooltip = (
    <TooltipContent>
      <p className="font-semibold">{skill.title}</p>
      {skill.proficiency && <p className="opacity-70">{skill.proficiency}</p>}
    </TooltipContent>
  );

  if (!skill.jumpUrl) {
    return (
      <li>
        <Tooltip>
          <TooltipTrigger asChild>
            <span
              className="group/skill block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              tabIndex={0}
            >
              {tile}
            </span>
          </TooltipTrigger>
          {tooltip}
        </Tooltip>
      </li>
    );
  }

  return (
    <li>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            className="group/skill block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            href={skill.jumpUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens credential)`}
          >
            {tile}
          </a>
        </TooltipTrigger>
        {tooltip}
      </Tooltip>
    </li>
  );
};

const Skills: React.FC = () => {
  const { t } = useI18n();
  const [skillsData, setSkillsData] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setSkillsData(await api.getSkills());
      } catch (error) {
        console.error('Failed to fetch skills data:', error);
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
  }, []);

  const groupLabels: Record<SkillCategory, string> = {
    ai: t('skills.ai'),
    backend: t('skills.backend'),
    cloudDevOps: t('skills.cloudDevOps'),
    frontend: t('skills.frontend'),
    languages: t('skills.languages'),
    mobile: t('skills.mobile'),
    monitoring: t('skills.monitoring'),
  };

  const groups = SKILL_GROUP_ORDER.map((key) => ({
    items: skillsData.filter((skill) => skill.category === key),
    key,
    label: groupLabels[key],
  })).filter((group) => group.items.length > 0);

  if (loading) {
    return (
      <div className={cn(SECTION_CLASS, 'text-center')} id="skills">
        <h3 className={TITLE_CLASS}>{t('skills.title')}</h3>
        <div>{t('common.loading')}</div>
      </div>
    );
  }

  return (
    <div className={SECTION_CLASS} id="skills">
      <motion.h3
        className={TITLE_CLASS}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {t('skills.title')}
      </motion.h3>
      <TooltipProvider>
        <ul className="w-full max-w-[820px] divide-y border-y">
          {groups.map((group, groupIndex) => (
            <motion.li
              key={group.key}
              className="grid gap-4 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: groupIndex * 0.06, duration: 0.5 }}
              viewport={{ amount: 0.2, once: true }}
            >
              <h4 className="text-sm font-semibold text-muted-foreground sm:pt-3.5">
                {group.label}
              </h4>
              <ul className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <SkillTile key={`${group.key}-${skill.title}`} skill={skill} />
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </TooltipProvider>
    </div>
  );
};

export default Skills;
