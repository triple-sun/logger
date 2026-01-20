import { ConsoleLogger, LogLevel } from ".";

describe('Logger', () => {
  describe('ConsoleLogger', () => {
    let logger: ConsoleLogger;

    /**
     * A collection of included console loggers to restore later.
     */
    const output = {
      debug: console.debug,
      info: console.info,
      warn: console.warn,
      error: console.error,
    };

    /**
     * The set of loggers to mock for checking outputs.
     */
    const mocks = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    beforeEach(() => {
      console.debug = mocks.debug = jest.fn();
      console.info = mocks.info = jest.fn();
      console.warn = mocks.warn = jest.fn();
      console.error = mocks.error = jest.fn();
      logger = new ConsoleLogger();
    });

    afterAll(() => {
      console.debug = output.debug;
      console.info = output.info;
      console.warn = output.warn;
      console.error = mocks.error;
    });

    describe('getLevel', () => {
      it('should have the default LogLevel', () => {
       expect(logger.getLevel()).toEqual(LogLevel.INFO);
      });

      it('should get LogLevel corrrectly', () => {
        for (const level of [LogLevel.DEBUG, LogLevel.ERROR, LogLevel.WARN, LogLevel.INFO]) {
          logger.setLevel(level);
         expect(logger.getLevel()).toEqual(level);
        }
      });
    });

    describe('setLevel', () => {
      it('should set the log level', () => {
        logger.setLevel(LogLevel.DEBUG);

        logger.debug('i am debug');
        logger.info('i am info');

       expect(mocks.debug).toHaveBeenCalledTimes(1);
       expect(mocks.info).toHaveBeenCalledTimes(1);

        logger.setLevel(LogLevel.INFO);

        logger.debug('i am debug');
        logger.info('i am info');

       expect(mocks.debug).toHaveBeenCalledTimes(1);
       expect(mocks.info).toHaveBeenCalledTimes(2);
      });
    });

    describe('setName', () => {
      it('should set the name', () => {
        logger.setName('foobles');

        logger.info('test');

       expect(mocks.info).toHaveBeenCalledTimes(1);
       expect(mocks.info).toHaveBeenNthCalledWith(1,...['[INFO] ', 'foobles', 'test'])
      });
    });

    describe('log levels', () => {
      describe('debug', () => {
        it('should write debug level messages', () => {
          logger.setLevel(LogLevel.DEBUG);

          logger.debug('debug');
          logger.info('info');
          logger.warn('warn');
          logger.error('error');

         expect(mocks.debug).toHaveBeenCalledTimes(1);
         expect(mocks.info).toHaveBeenCalledTimes(1);
         expect(mocks.warn).toHaveBeenCalledTimes(1);
         expect(mocks.error).toHaveBeenCalledTimes(1);
        });
      });

      describe('info', () => {
        it('should write info level messages', () => {
          logger.setLevel(LogLevel.INFO);

          logger.debug('debug');
          logger.info('info');
          logger.warn('warn');
          logger.error('error');

         expect(mocks.debug).toHaveBeenCalledTimes(0);
         expect(mocks.info).toHaveBeenCalledTimes(1);
         expect(mocks.warn).toHaveBeenCalledTimes(1);
         expect(mocks.error).toHaveBeenCalledTimes(1);
        });
      });

      describe('warn', () => {
        it('should write warn level messages', () => {
          logger.setLevel(LogLevel.WARN);

          logger.debug('debug');
          logger.info('info');
          logger.warn('warn');
          logger.error('error');

         expect(mocks.debug).toHaveBeenCalledTimes(0);
         expect(mocks.info).toHaveBeenCalledTimes(0);
         expect(mocks.warn).toHaveBeenCalledTimes(1);
         expect(mocks.error).toHaveBeenCalledTimes(1);
        });
      });

      describe('error', () => {
        it('should write error level messages', () => {
          logger.setLevel(LogLevel.ERROR);

          logger.debug('debug');
          logger.info('info');
          logger.warn('warn');
          logger.error('error');

         expect(mocks.debug).toHaveBeenCalledTimes(0);
         expect(mocks.info).toHaveBeenCalledTimes(0);
         expect(mocks.warn).toHaveBeenCalledTimes(0);
         expect(mocks.error).toHaveBeenCalledTimes(1);
        });
      });
    });
  });
});
