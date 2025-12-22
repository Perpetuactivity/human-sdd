import { intro, outro, isCancel, cancel, text, select, multiselect, group, tasks, log, groupMultiselect, spinner, confirm } from '@clack/prompts';
import color from 'picocolors';
import { platform } from 'os';

intro(`Human-Main SDD in ${platform}`);

const value = await text({
  message: 'What is the meaning of life?',
});

if (isCancel(value)) {
  // switch when `ctrl + c`
  cancel('Operation cancelled.');
  process.exit(0);
}

const shouldContinue = await confirm({
  message: 'This is not AI-First Development. Do you want to continue?',
});

if (!shouldContinue) {
  cancel('Operation cancelled.');
  process.exit(0);
}

const agentType = await select({
  message: 'Pick an agent type.',
  options: [
    // { value: 'copilot', label: 'GitHub Copilot' },
    { value: 'cursor', label: 'Cursor' },
    // { value: 'cline', label: 'Cline' },
    // { value: 'tabnine', label: 'Tabnine' },
    // { value: 'claude-code', label: 'Claude Code' },
    // { value: 'codex-cli', label: 'CodeX CLI' },
    // { value: 'windsurf', label: 'Windsurf' },
    // { value: 'kiro', label: 'Kiro' },
    // { value: 'antigravity', label: 'Antigravity' },
    // { value: 'qoder', label: 'Qoder' },
    // { value: 'others', label: 'others' },
  ],
});

const installCommand = await groupMultiselect({
  message: 'Select install command.',
  options: {
    all: [
      { value: 'implementation', label: 'create-implementation' },
      { value: 'specifications', label: 'create-specifications' },
      { value: 'restriction', label: 'create-restriction' },
      { value: 'overall-task', label: 'create-overall-task' },
      { value: 'action-task', label: 'create-action-task' },
      { value: 'task-completion-status-check', label: 'task-completion-status-check' },
      { value: 'code-review', label: 'code-review' },
    ]
  }
})

const installPath = await text({
  message: 'Enter the install path.',
  placeholder: 'Enter the install path.',
});

const s = spinner();
s.start('Installing via npm');
// Do installation here
s.stop('Installed via npm');


// console.log(group.name, group.age, group.color);

await tasks([
  {
    title: 'Installing via npm',
    task: async (message) => {
      // Do installation here
      return 'Installed via npm';
    },
  },
]);

log.info('Info!');
log.success('Success!');
log.step('Step!');
log.warn('Warn!');
log.error('Error!');
log.message('Hello, World', { symbol: color.cyan('~') });

// Do stuff
outro(`You're all set!`);
