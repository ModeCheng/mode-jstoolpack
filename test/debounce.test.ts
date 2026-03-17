import { debounce } from "../src/function";

beforeEach(() => {
    jest.useFakeTimers();
});

afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
});

test('等待时间之后调用函数', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);
    
    debouncedFunc();
    expect(func).toHaveBeenCalledTimes(0);
    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(0);
    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(1);
});


test('防抖函数执行时，始终只执行一次调用' , () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc('a')
    debouncedFunc('b')
    debouncedFunc('c')

    jest.advanceTimersByTime(1000);
    expect(func).toHaveBeenCalledTimes(1);
    expect(func).toHaveBeenCalledWith('c');
});
test('等待时间内调用，重置计时器', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc()
    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(0);
    debouncedFunc()
    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(0);


    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(1);
})
