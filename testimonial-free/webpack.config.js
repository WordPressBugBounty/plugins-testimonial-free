const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const path = require("path");
const postcssNesting = require("postcss-nesting");

// Swiper 12 ships CSS with native nesting (`&.swiper-horizontal { … }`), which
// older browsers drop. Flatten it at build time by running postcss-nesting
// first in wp-scripts' own PostCSS chain (keeps its preset and cssnano).
const withNesting = (loader) => {
    const plugins = loader?.options?.postcssOptions?.plugins;
    if (!String(loader?.loader).includes("postcss-loader") || !Array.isArray(plugins)) {
        return loader;
    }
    return {
        ...loader,
        options: {
            ...loader.options,
            postcssOptions: {
                ...loader.options.postcssOptions,
                plugins: [postcssNesting(), ...plugins],
            },
        },
    };
};

module.exports = {
    ...defaultConfig,
    module: {
        ...defaultConfig.module,
        rules: defaultConfig.module.rules.map((rule) =>
            Array.isArray(rule.use) ? { ...rule, use: rule.use.map(withNesting) } : rule
        ),
    },
    output: {
        ...defaultConfig.output,
        clean: false, // Prevent webpack from cleaning dist directory
    },
    resolve: {
        ...defaultConfig.resolve,
        alias: {
            ...defaultConfig.resolve.alias,
            "@testimonial/components": path.resolve(__dirname, "app/components/"),
            "@testimonial/controls": path.resolve(__dirname, "app/controls/Controls.jsx"),
            "@testimonial/constants": path.resolve(__dirname, "app/constants/"),
            "@testimonial/templates": path.resolve(__dirname, "app/templates/"),
            "@testimonial/hooks": path.resolve(__dirname, "app/hooks/"),
            "@testimonial/icons": path.resolve(__dirname, "app/icons/"),
            "@testimonial/context": path.resolve(__dirname, "app/context/"),
        },
    },
};