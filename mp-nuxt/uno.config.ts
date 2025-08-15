// uno.config.ts
import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
    presets: [
        presetUno(),
        presetAttributify(), // use attributes like flex="~" p="4"
        presetIcons({        // use i-... classes, e.g. i-mdi-home
            scale: 1.2
        })
    ],
    // safelist: ['p-4', 'md:p-8'] // add always-included utilities if needed
})