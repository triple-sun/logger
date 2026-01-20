/**
 * Severity levels for log entries
 */
export enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug',
}

/**
 * Interface for objects where objects in this package's logs can be sent (can be used as `logger` option).
 */
export interface Logger {
  /**
   * Output debug message
   * @param msg unknown data to log
   */
  debug(...msg: unknown[]): void;

  /**
   * Output info message
   * @param msg unknown data to log
   */
  info(...msg: unknown[]): void;

  /**
   * Output warn message
   * @param msg unknown data to log
   */
  warn(...msg: unknown[]): void;

  /**
   * Output error message
   * @param msg unknown data to log
   */
  error(...msg: unknown[]): void;

  /**
   * This disables all logging below the given level, so that after a log.setLevel("warn") call log.warn("something")
   * or log.error("something") will output messages, but log.info("something") will not.
   * @param level as a string, like 'error' (case-insensitive)
   */
  setLevel(level: LogLevel): void;

  /**
   * Return the current LogLevel.
   */
  getLevel(): LogLevel;

  /**
   * This allows the instance to be named so that they can easily be filtered when munknown loggers are sending output
   * to the same destination.
   * @param name as a string, will be output with every log after the level
   */
  setName(name: string): void;
}

/**
 * Default logger which logs to stdout and stderr
 * */
export class ConsoleLogger implements Logger {
  /** Setting for level */
  private level: LogLevel;

  /** Name */
  private name: string;

  /** Map of labels for each log level */
  private static labels: Map<LogLevel, string> = (() => {
    const entries = Object.entries(LogLevel) as [string, LogLevel][];
    const map = entries.map(([key, value]) => [value, `[${key}] `] as [LogLevel, string]);
    return new Map(map);
  })();

  /** Map of severity as comparable numbers for each log level */
  private static severity: { [key in LogLevel]: number } = {
    [LogLevel.ERROR]: 400,
    [LogLevel.WARN]: 300,
    [LogLevel.INFO]: 200,
    [LogLevel.DEBUG]: 100,
  };

  public constructor() {
    this.level = LogLevel.INFO;
    this.name = '';
  }

  public getLevel(): LogLevel {
    return this.level;
  }

  public setLevel(level: LogLevel): void {
    this.level = level;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public debug(...msg: unknown[]): void {
    if (ConsoleLogger.isAsOrMoreSevere(LogLevel.DEBUG, this.level)) {
      console.debug(ConsoleLogger.labels.get(LogLevel.DEBUG), this.name, ...msg);
    }
  }

  public info(...msg: unknown[]): void {
    if (ConsoleLogger.isAsOrMoreSevere(LogLevel.INFO, this.level)) {
      console.info(ConsoleLogger.labels.get(LogLevel.INFO), this.name, ...msg);
    }
  }

  public warn(...msg: unknown[]): void {
    if (ConsoleLogger.isAsOrMoreSevere(LogLevel.WARN, this.level)) {
      console.warn(ConsoleLogger.labels.get(LogLevel.WARN), this.name, ...msg);
    }
  }

  public error(...msg: unknown[]): void {
    if (ConsoleLogger.isAsOrMoreSevere(LogLevel.ERROR, this.level)) {
      console.error(ConsoleLogger.labels.get(LogLevel.ERROR), this.name, ...msg);
    }
  }

  private static isAsOrMoreSevere(a: LogLevel, b: LogLevel): boolean {
    return ConsoleLogger.severity[a] >= ConsoleLogger.severity[b];
  }
}
