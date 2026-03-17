import { range } from '../src/array';

test('正确的情况', () => {
    expect(range(1, 6)).toEqual([1, 2, 3, 4, 5]);
    expect(range(1, 6, 2)).toEqual([1, 3, 5]);

    expect(range(6, 1)).toEqual([6, 5, 4, 3, 2]);
    expect(range(6, 1, -2)).toEqual([6, 4, 2]);
});

test('错误的情况', () => {
    expect(range()).toEqual([]);
    expect(range('a','b','c')).toEqual([]);
});

test('只传入 start', () => {
    //相当于默认结束值为 0
    expect(range(2)).toEqual([2,1]);
    expect(range(-2)).toEqual([-2,-1]);
});

test('测试 step', () => {
    expect(range(1, 6, -2)).toEqual([1, 3, 5]);
    expect(range(6, 1, 2)).toEqual([6, 4, 2]);
});