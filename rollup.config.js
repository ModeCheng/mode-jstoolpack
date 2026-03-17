import typescript from 'rollup-plugin-typescript2'
import resolve from 'rollup-plugin-node-resolve'
import commonjs from 'rollup-plugin-commonjs'
import { terser } from 'rollup-plugin-terser'

const outputConfig = [
    {
        // 打包为 commonjs 模块
        file: 'dist/index.common.js',
        format: 'cjs',
        export: 'default',
    },
    {
        // 打包为 ESM 模块
        file: 'dist/index.esm.js',
        format: 'es',
        export: 'named',
    },
    {
        // 打包为 umd 模块
        file: 'dist/index.umd.js',
        format: 'umd',
        name: 'mjstp',
        export: 'default',
    }
]

export default outputConfig.map(config => ({
    input: 'src/index.ts',
    output: {
        ...config,
    },
    plugins: [
        typescript(),
        resolve(),
        commonjs(),
        terser(),
    ],
}))