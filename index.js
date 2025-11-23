import { intro, outro, isCancel, cancel, text, select, multiselect, group, tasks, log, groupMultiselect, spinner } from '@clack/prompts';
import color from 'picocolors';

intro(`create-my-app`);


const value = await text({
  message: 'What is the meaning of life?',
});

if (isCancel(value)) {
  // switch when `ctrl + c`
  cancel('Operation cancelled.');
  process.exit(0);
}

import { confirm } from '@clack/prompts';

const shouldContinue = await confirm({
  message: 'Do you want to continue?',
});

const projectType = await select({
  message: 'Pick a project type.',
  options: [
    { value: 'ts', label: 'TypeScript' },
    { value: 'js', label: 'JavaScript', disabled: true },
    { value: 'coffee', label: 'CoffeeScript', hint: 'oh no' },
  ],
});

const additionalTools = await multiselect({
  message: 'Select additional tools.',
  options: [
    { value: 'eslint', label: 'ESLint', hint: 'recommended' },
    { value: 'prettier', label: 'Prettier', disabled: true },
    { value: 'gh-action', label: 'GitHub Action' },
  ],
  required: false,
});

const basket = await groupMultiselect({
  message: 'Select your favorite fruits and vegetables:',
  options: {
    fruits: [
      { value: 'apple', label: 'apple' },
      { value: 'banana', label: 'banana' },
      { value: 'cherry', label: 'cherry' },
    ],
    vegetables: [
      { value: 'carrot', label: 'carrot' },
      { value: 'spinach', label: 'spinach' },
      { value: 'potato', label: 'potato' },
    ]
  }
});

const s = spinner();
s.start('Installing via npm');
// Do installation here
s.stop('Installed via npm');

const grouping = await group(
  {
    name: () => text({ message: 'What is your name?' }),
    age: () => text({ message: 'What is your age?' }),
    color: ({ results }) =>
      multiselect({
        message: `What is your favorite color ${results.name}?`,
        options: [
          { value: 'red', label: 'Red' },
          { value: 'green', label: 'Green' },
          { value: 'blue', label: 'Blue' },
        ],
      }),
  },
  {
    // On Cancel callback that wraps the group
    // So if the user cancels one of the prompts in the group this function will be called
    onCancel: ({ results }) => {
      cancel('Operation cancelled.');
      process.exit(0);
    },
  }
);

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
