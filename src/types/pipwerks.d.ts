declare module 'pipwerks-scorm-api-wrapper' {
  export interface PipwerksSCORM {
    version: string | null;
    handleCompletionStatus: boolean;
    handleExitMode: boolean;
    debug: {
      isActive: boolean;
    };
    init: () => boolean;
    get: (parameter: string) => string;
    set: (parameter: string, value: string) => boolean;
    save: () => boolean;
    quit: () => boolean;
    connection: {
      isActive: boolean;
    };
  }

  export const SCORM: PipwerksSCORM;
  export default { SCORM };
}
