const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {

 	mode: 'development',

  	entry: {
		index: './index.js',
 	},
 	output: {
		filename: '[name].bundle.js',
		path: path.resolve(__dirname, 'dist'),
		clean: true,
        // Ensure the bundle is compatible with <script type="module"> and importmap
        module: true,
        environment: { module: true },
 	},
    experiments: {
        outputModule: true,
    },
    externalsType: 'module',
    externals: {
        three: 'three',
        'three/addons/': 'three/addons/'
    },

 	plugins: [
		new HtmlWebpackPlugin({
		  template: './index.html',
		  favicon: './src/mountain.png',
		  inject: 'body',
          scriptLoading: 'blocking', // Use blocking, then replace in output if needed, but since we output module, we need type="module"
		  chunks: ['index'],
		  filename: 'index.html'
		}),
 	],

  	devtool: 'inline-source-map',
  	devServer: {
		contentBase: './dist',
		port: 8080
  	},

  	module: {
		rules: [
	  		{
			test: /\.css$/i,
			use: ['style-loader', 'css-loader'],
	  		},
	  	{
			test: /\.(png|svg|jpg|jpeg|gif)$/i,
			type: 'asset/resource',
	  	},
	  		{
			test: /\.(glsl|vs|fs|vert|frag)$/,
			exclude: /node_modules/,
			use: [
		  		'raw-loader',
		  		'glslify-loader'
				]
	  		}
		],
 	},
};
