// CSS custom properties cannot be used as media conditions.
// Expand shared media tokens at build time without shipping a runtime helper.
const breakpoints = { compact: '23rem', phone: '30rem', mobile: '50rem', tablet: '62rem' };
export default {
  plugins: [
    {
      postcssPlugin: 'five-stars-breakpoints',
      AtRule: {
        media(rule) {
          for (const [name, width] of Object.entries(breakpoints)) {
            if (rule.params === '(--' + name + ')') rule.params = '(max-width: ' + width + ')';
          }
        },
      },
    },
  ],
};
