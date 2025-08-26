import MiniCssExtractPlugin from 'mini-css-extract-plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config: any, { isServer }: { isServer: boolean }) {
    config.plugins.push(
      new MiniCssExtractPlugin({
        filename: 'static/css/[name].css',
        chunkFilename: 'static/css/[name].chunk.css',
      })
    );

    config.module.rules.push({
      test: /\\.css$/i,
      use: [MiniCssExtractPlugin.loader, 'css-loader'],
    });

    return config;
  },
};

module.exports = nextConfig;
