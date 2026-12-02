# Skills

Each folder is a reusable workflow in `SKILL.md` format: a short YAML header (`name`, `description`) and step-by-step instructions the assistant should follow when the task matches.

| Skill | Use when… |
| --- | --- |
| [requirements-to-uat](requirements-to-uat/SKILL.md) | You have a brief or stories and need a testable UAT pack |
| [dashboard-from-question](dashboard-from-question/SKILL.md) | You have a business question and need metrics, a model sketch, and a layout |
| [sql-practice-session](sql-practice-session/SKILL.md) | You want a single, level-appropriate SQL practice session with review |
| [job-application-pack](job-application-pack/SKILL.md) | You have a job description and a CV, and need a honest tailored pack |

## How to use them

- **Tools that load skills automatically:** point the tool at this `skills/` folder, or copy the skill folders into the location it expects (often a `skills/` directory in a project or in your user config). The `description` field is what the tool uses to decide when to load the skill, so keep it accurate if you edit it.
- **Tools that do not support skills:** open the `SKILL.md` and paste it into the chat, or follow the steps yourself.

These workflows complement the [instruction files](../instructions/) and [prompts](../prompts/). A skill is the checklist; an instruction file is the standing style and quality bar.
