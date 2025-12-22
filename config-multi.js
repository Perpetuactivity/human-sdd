import { platform } from 'os';

/**
 * @returns {string} the home directory of the current user
 */
export function getHomeDirectory() {
  if (platform === 'win32') {
    return process.env.USERPROFILE;
  } else {
    return process.env.HOME;
  }
}

export function getToolPath(toolName) {
  const homeDirectory = getHomeDirectory();
  switch (toolName) {
    // case 'copilot':
    //   return `${homeDirectory}/.github`;
    case 'cursor':
      return `${homeDirectory}/.cursor/extensions`;
    // case 'cline':
    //   return `${homeDirectory}/.cline`;
    // case 'tabnine':
    //   return `${homeDirectory}/.tabnine`;
    // case 'claude-code':
    case _:
      throw new Error(`Unsupported tool: ${toolName}`);
  }
}

/*
github copilot:
  - ~/.github
    - https://code.visualstudio.com/docs/copilot/customization/overview
  - instructions/*.instruction.md
    - https://code.visualstudio.com/docs/copilot/customization/custom-instructions
  - prompts/*.prompt.md
    - https://code.visualstudio.com/docs/copilot/customization/prompt-files

*/
