module.exports = {
  presets: [
    [ '@babel/preset-env', { targets: { esmodule: true } } ],
    [ '@babel/preset-react', { runtime: 'automatic' } ],
  ],
};

// module.exports = {
//   presets: [
//     ['@babel/preset-env', {targets: {node: 'current'}}],
//     '@babel/preset-typescript',
//   ],
// };