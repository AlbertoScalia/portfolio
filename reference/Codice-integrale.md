## .env.example

Raccoglie i soli parametri pubblici e la configurazione della build.

````example
# Public HTTPS origin only. Set the subdirectory separately.
VITE_SITE_URL=https://albertoscalia.github.io
VITE_BASE_PATH=/portfolio/
VITE_INDEXABLE=true
VITE_EMAIL=albscalia@gmail.com
VITE_LINKEDIN=https://www.linkedin.com/in/alberto-scalia/
VITE_GITHUB=https://github.com/AlbertoScalia
VITE_BEHANCE=https://www.behance.net/albescalia
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
# Optional basename of an existing PDF in public/
CV_FILE=

````

## .gitignore

Separa dipendenze, variabili locali, file generati ed esiti dei test dal controllo versione.

````
node_modules/
dist/
.ssr/
.env*
!.env.example
src/generated.json
public/generated/
playwright-report/
*.local
.qa-*/
Alberto-Scalia-Preview.html

.pages-stage/
.pages-backup*/

````

## package.json

Fissa stack, requisiti e comandi di verifica e distribuzione.

````json
{
  "name": "alberto-scalia-portfolio",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "engines": {
    "node": "^22.12.0 || >=24"
  },
  "scripts": {
    "prepare:site": "node scripts/prepare.mjs",
    "dev": "node scripts/prepare.mjs --dev && vite",
    "build": "npm run prepare:site && vite build && vite build --ssr src/entry-server.jsx --outDir .ssr && node scripts/export.mjs && node scripts/pages.mjs",
    "preview": "vite preview --outDir docs",
    "test": "node --test tests/*.test.mjs",
    "test:browser": "node tests/browser.mjs",
    "release": "npm run build && npm test && node scripts/release.mjs",
    "test:configured": "node tests/configured.mjs",
    "import:contact": "node scripts/import-contact.mjs",
    "import:assets": "node scripts/import-assets.mjs"
  },
  "dependencies": {
    "@emailjs/browser": "4.4.1",
    "@fontsource-variable/inter": "5.3.2",
    "@phosphor-icons/react": "2.1.10",
    "framer-motion": "12.43.0",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "react-router-dom": "7.18.8"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "5.2.0",
    "autoprefixer": "10.7.1",
    "axe-core": "4.14.1",
    "playwright": "1.66.1",
    "postcss": "8.5.35",
    "prettier": "3.10.3",
    "sharp": "0.35.6",
    "tailwindcss": "3.4.19",
    "vite": "7.3.8"
  }
}

````

## package-lock.json

Riproduce l’albero delle dipendenze usato per il collaudo con npm ci.

````json
{
  "name": "alberto-scalia-portfolio",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "alberto-scalia-portfolio",
      "version": "1.0.0",
      "dependencies": {
        "@emailjs/browser": "4.4.1",
        "@fontsource-variable/inter": "5.3.2",
        "@phosphor-icons/react": "2.1.10",
        "framer-motion": "12.43.0",
        "react": "19.3.1",
        "react-dom": "19.3.1",
        "react-router-dom": "7.18.8"
      },
      "devDependencies": {
        "@vitejs/plugin-react": "5.2.0",
        "autoprefixer": "10.7.1",
        "axe-core": "4.14.1",
        "playwright": "1.66.1",
        "postcss": "8.5.35",
        "prettier": "3.10.3",
        "sharp": "0.35.6",
        "tailwindcss": "3.4.19",
        "vite": "7.3.8"
      },
      "engines": {
        "node": "^22.12.0 || >=24"
      }
    },
    "node_modules/@alloc/quick-lru": {
      "version": "5.3.0",
      "resolved": "https://registry.npmjs.org/@alloc/quick-lru/-/quick-lru-5.3.0.tgz",
      "integrity": "sha512-U4+70Pc5ZS9osnCBCE5Jha/ciHM+Yp+CNMNC/7HvYbNRk1Ldd+f7qO65W5qfhu/TCv+/ozljlXXe9Nj8419DMA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/@babel/code-frame": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.20.tgz",
      "integrity": "sha512-ftjFDL2cqMzvvK/x59SijatQjZM4E3T3bPdE7SyLerjEKvoVwQ6KZHGNqadPM75GWCIWNf6oH5HhF+0zP1bVIA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-validator-identifier": "^7.29.20",
        "js-tokens": "^4.0.0",
        "picocolors": "^1.1.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/compat-data": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/compat-data/-/compat-data-7.29.17.tgz",
      "integrity": "sha512-pC/HCNB1loXYCLB9S7FDieWKJiXH8LJTUGFvVAm+7hWUKBjL07EcvVITNH9KlXdS/TTSbChZHZCYx/yag6LbRw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core": {
      "version": "7.29.21",
      "resolved": "https://registry.npmjs.org/@babel/core/-/core-7.29.21.tgz",
      "integrity": "sha512-WD4kaNmOSQGaxkOK22xRSuTBuiMmzUkyikrdDB7chb6WGJjhK+WGoKDWzZYMP7cq7/NLKLhRILEjkS04CgDSxg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.20",
        "@babel/generator": "^7.29.21",
        "@babel/helper-compilation-targets": "^7.29.17",
        "@babel/helper-module-transforms": "^7.29.20",
        "@babel/helpers": "^7.29.20",
        "@babel/parser": "^7.29.21",
        "@babel/template": "^7.29.17",
        "@babel/traverse": "^7.29.20",
        "@babel/types": "^7.29.20",
        "@jridgewell/remapping": "^2.3.5",
        "convert-source-map": "^2.0.0",
        "debug": "^4.1.0",
        "gensync": "^1.0.0-beta.2",
        "json5": "^2.2.3",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/babel"
      }
    },
    "node_modules/@babel/generator": {
      "version": "7.29.21",
      "resolved": "https://registry.npmjs.org/@babel/generator/-/generator-7.29.21.tgz",
      "integrity": "sha512-XTvECOgxeSxxAn7QIbxC9yVz/FfQ1V3OTu/KXvPMT3oueG3BOHToGVlvRRt2FYV+dXiecxQ5Cc+MbcbQ8QKaBw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.29.21",
        "@babel/types": "^7.29.20",
        "@jridgewell/gen-mapping": "^0.3.12",
        "@jridgewell/trace-mapping": "^0.3.28",
        "jsesc": "^3.0.2"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-compilation-targets": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-compilation-targets/-/helper-compilation-targets-7.29.17.tgz",
      "integrity": "sha512-6uFqkZstBw0lSRaEr/7HNuqURHubX4BvnN0FbbIBNFa5/nUcKLp5AFubCcUlbik9mI/Ztsz3mdjjpqoF3dVqrA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/compat-data": "^7.29.17",
        "@babel/helper-validator-option": "^7.29.17",
        "browserslist": "^4.24.0",
        "lru-cache": "^5.1.1",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-globals": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-globals/-/helper-globals-7.29.17.tgz",
      "integrity": "sha512-SeQUwFlH8hH1vjUmBFeqwxt6Nsjp01MKEZOtZPJ86lpA4GBdb/o0dShjC+Awf7v74/+84KIL1RiJ4TOJj6gU+A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-module-imports": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-imports/-/helper-module-imports-7.29.17.tgz",
      "integrity": "sha512-bLxkfvUEHeWShbadKTm7EfDCkosXZh6PjWEa9bYiCuob24c0nm388ara2Hz6KisGaXe+XCsi6VyfJNSJjeUUwg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/traverse": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-module-transforms": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-transforms/-/helper-module-transforms-7.29.20.tgz",
      "integrity": "sha512-rKaxCI9DAri2gcz+ha+Ck14stgOhrMtJ6GDbh5I2J21YjaR6pjlRG3hCrTmXk0NVmcDJXH0OYQgPanW3k9SI9A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-imports": "^7.29.17",
        "@babel/helper-validator-identifier": "^7.29.20",
        "@babel/traverse": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-plugin-utils": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-plugin-utils/-/helper-plugin-utils-7.29.17.tgz",
      "integrity": "sha512-pdztM6tDPJu52CYy07frAD1XpDAvndtxPhPyehcarNv5Pyq5hutWmTVXd0XIPaI749vUIJ+vxG6KYWoVExn+lg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-string-parser": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.29.20.tgz",
      "integrity": "sha512-sPRQqeKNPZPktD7DhGmytVyH0Ay2SSAMww5db18ElaHSYjeQAJU6sDteBQSNRK9lJyOMPReVD5AzsFDAE2vhew==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.20.tgz",
      "integrity": "sha512-k1kpe/n+l8pQW3pgxjRZQbnesfk1DSQpVV7pQ98VEe0EtK4LD79cFg576z6epzA/5WsKv5Gm866TD2tkH2+kvA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-option": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-option/-/helper-validator-option-7.29.17.tgz",
      "integrity": "sha512-Pr+bjfbd4TYVax16KyHVyElTnid5nbWQWQvA/dPlESoKVZ8B4eTAUhoqug/mtD9hWAEgIQIOyvjUBMI9HjdrGw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helpers": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helpers/-/helpers-7.29.20.tgz",
      "integrity": "sha512-4XQ2h72x+yjcaUL1YSrHhd/OOzR5AKC6eIVS1goz1/4oGAMzRAyAiHPUKzHPmia/HWVna43J4IC148e6jEMIUg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/template": "^7.29.17",
        "@babel/types": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/parser": {
      "version": "7.29.21",
      "resolved": "https://registry.npmjs.org/@babel/parser/-/parser-7.29.21.tgz",
      "integrity": "sha512-PBD4t1z/yythmTKxpfqMBzoILri96GfWiGk/oB9N6D9dRdX+8MRgv7SWuS2JKGMgqzPv8OmCRjQndxa0y9km7Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.20"
      },
      "bin": {
        "parser": "bin/babel-parser.js"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-self": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-self/-/plugin-transform-react-jsx-self-7.29.7.tgz",
      "integrity": "sha512-TL0hMc9xzy86VD31nUiwzd5otRAcyEPcsegCxolO0PvcXuH1v0kECe/UIznYFihpkvU5wg/jk4v0TTEFfm53fw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-source": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-source/-/plugin-transform-react-jsx-source-7.29.7.tgz",
      "integrity": "sha512-06IyK09H3wi4cGbhDBwp5gUGo0IKtnYa8tyTiephirPCK6fbobVGiXMMI5zLQ4aKEYP3wZ3ArU44o+8KMrSG/Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/template": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/template/-/template-7.29.17.tgz",
      "integrity": "sha512-D4nOLKOzIBwn7/Z78h3UPEwzFObmPVTukBJ9+63BijgMVeLj6mQ77FJb6YCZ4QBo6VjAk/yj4QnpKusTcBy6vA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.17",
        "@babel/parser": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/traverse": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/traverse/-/traverse-7.29.20.tgz",
      "integrity": "sha512-yJWBUn9KwtMmRXwyAd0fSntKcxke1Mre5zP58Img03DpZnp1Rz/w4OFAn0y/7Jz3EaaonB8ENwe68URV8d8Rhg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.20",
        "@babel/generator": "^7.29.20",
        "@babel/helper-globals": "^7.29.17",
        "@babel/parser": "^7.29.20",
        "@babel/template": "^7.29.17",
        "@babel/types": "^7.29.20",
        "debug": "^4.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/types": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/types/-/types-7.29.20.tgz",
      "integrity": "sha512-Ba/6lOf3owPUZdMZL2e28M8VRCJ9MTC8Kni0sIdTAneihvp+frPRIuVDBMktmpx2Wpk74ZH7OYQ+SZq+KN58Kg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-string-parser": "^7.29.20",
        "@babel/helper-validator-identifier": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@emailjs/browser": {
      "version": "4.4.1",
      "resolved": "https://registry.npmjs.org/@emailjs/browser/-/browser-4.4.1.tgz",
      "integrity": "sha512-DGSlP9sPvyFba3to2A50kDtZ+pXVp/0rhmqs2LmbMS3I5J8FSOgLwzY2Xb4qfKlOVHh29EAutLYwe5yuEZmEFg==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/@emnapi/runtime": {
      "version": "1.11.3",
      "resolved": "https://registry.npmjs.org/@emnapi/runtime/-/runtime-1.11.3.tgz",
      "integrity": "sha512-Xz4Tpyki7XyrpbUK1jR1AhdAdaXyhhY4lZ3neLodmhpuWfy2PAQN5B46sAiU4liOXGLkHypn/qU+jvfWSCYYLA==",
      "dev": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@esbuild/aix-ppc64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/aix-ppc64/-/aix-ppc64-0.28.2.tgz",
      "integrity": "sha512-XExcO+dvLKvVtNTibSTBej1NCAbaGhWn9Ww1ZPx80qsahhPFe/8jgWP0IchNe0F3HwkU7n8ejhH8bjonqht8mQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "aix"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-arm": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm/-/android-arm-0.28.2.tgz",
      "integrity": "sha512-kXXoiPVVGQcnIYGOeaovwOURpniDBpSq4A03qkQ+BMQqtGG6HYap3xne9C1O1yo4TR3qxlCX5IqqmX6fFo2Lqg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm64/-/android-arm64-0.28.2.tgz",
      "integrity": "sha512-5YfKeeI8qWfBZIX+u2xZC3Zlb3Os/gLS2sbEKM+I4ZOcsWmHS2WLysCcQZDAFRslDUU5Oiq44gf6PYN1vGwG5A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/android-x64/-/android-x64-0.28.2.tgz",
      "integrity": "sha512-O387ite7SzUyCcy3JQX4P4bLtEA7bLLkx+esve5JHnyYfNTxcVpXZo9jhdB0lTKN44gztELTdU7nS8Nr16Fs1Q==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/darwin-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-arm64/-/darwin-arm64-0.28.2.tgz",
      "integrity": "sha512-n4KqkOQrraxHJcgjM1RvwbigfQKIKJVpM7xp+KsxiyUSrRdIXnt73VhrPAx0fV44hgfmIVKjxMN9J1t5jySVkw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/darwin-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-x64/-/darwin-x64-0.28.2.tgz",
      "integrity": "sha512-uq6suIWYP37qzGddBKPw5QEQPi6HiLGsO7UmkpfyaYNQ3D+rN6w6WfwH+nuqcGXWvawGwxOEroO4YGnFh95azw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/freebsd-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-arm64/-/freebsd-arm64-0.28.2.tgz",
      "integrity": "sha512-n+I0BTSRIoy+d6RPKnEVwql5UwBJolytvY4mAOIEJorKlqgPII8ix6slVVrfZ5Tnj7glIZvloylbB/EJPMWEXw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/freebsd-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-x64/-/freebsd-x64-0.28.2.tgz",
      "integrity": "sha512-78XJTJkvPs0kz2w61301PJjXl4g7q3JqiYMZ/M/yVI73EHBrCRTgkhu9oqG7vPqq+a/yadEW8aD+agKlk5xrmg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-arm": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm/-/linux-arm-0.28.2.tgz",
      "integrity": "sha512-XlDnu2q5yoqems+xay6wSAcg9DDD7K9RLKZEBOMZm3ckNpJBvOX20tSfby8KfrrhINDyv9V2YVZKY/SpoGJI8w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm64/-/linux-arm64-0.28.2.tgz",
      "integrity": "sha512-pW4AC0P3it8c7do9MVM4p51FzHzdM/TZrerurgRcHJ2WTa1VQ1CIq18xncfpBJw4ojkiZZrKW2yIBWBP92j6Ug==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-ia32": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ia32/-/linux-ia32-0.28.2.tgz",
      "integrity": "sha512-CYbnj78HsIeA+DhgUKgFCfvNsTHFhMMrinUrMZpDXJXKN8T3XViTZ/+wtHeVxEWY8ewSzTFN+nRmSwO2tZaLUQ==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-loong64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-loong64/-/linux-loong64-0.28.2.tgz",
      "integrity": "sha512-buwkd8nsph4R+ajRvw0qM5Hja/TXQow3ptzWO2EbG/cqcIkHloRrdlBtQlshyYGTNFvfkfJ5tpPLVkY4DtsPfQ==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-mips64el": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-mips64el/-/linux-mips64el-0.28.2.tgz",
      "integrity": "sha512-ZVykbDyk7519VwiNb9Lcj9m8XM6v5V9uKPvrEMkkEedVewf+0itkhahp4HDpgERXhwLRpWFypsGbG/J8s0QjJA==",
      "cpu": [
        "mips64el"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-ppc64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ppc64/-/linux-ppc64-0.28.2.tgz",
      "integrity": "sha512-CAXl+Dtd9UUuJd8pKKdwh6MLm3MUMiqMPmhZ3tTSXPqfyQ3vDl6R5hZdZ/kYojK4ofXtdfSv1tFq8XzWx3heNQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-riscv64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-riscv64/-/linux-riscv64-0.28.2.tgz",
      "integrity": "sha512-GeXCej4IQtU1B+QlDV8W/RRvbzI3O/Stss+/bCXv4lZls5WGRtu2a+3JkA3i4qIUlMXpcHebWpF8AkJhATowuA==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-s390x": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-s390x/-/linux-s390x-0.28.2.tgz",
      "integrity": "sha512-3H1weTYZPxt/WOhByszQZybS9w5lKzUn1FDMsgEChbHWQwHYQQRfBxgCcZvPhjHfKyJjIievvMmEUawJrdY9Dg==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-x64/-/linux-x64-0.28.2.tgz",
      "integrity": "sha512-4xTZr1FUmSoQW4XIWmit3tzQrUTZM+N3P0XV8xROKYF50XfI7xeO90+1bZvNwxIufQ9hDQVRJH5YhgPVF8A/HQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/netbsd-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-arm64/-/netbsd-arm64-0.28.2.tgz",
      "integrity": "sha512-sSATRjPeDBg3pdgHoQfoYBob11Kk1FGa9lui5RIHZCoCkJa9QKlvl3/vKz2usCmYYjs7ymJR/2Nnsqe+Hjt5nw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/netbsd-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-x64/-/netbsd-x64-0.28.2.tgz",
      "integrity": "sha512-lqnzCV+mM0gIADaKihiCg6ifgfU2L3h5E33rNQBN1Y4MaVGnzryzmvvf7UHxprpQdE8hpqLolJ9Rl+SkIRDpyw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openbsd-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-arm64/-/openbsd-arm64-0.28.2.tgz",
      "integrity": "sha512-AL2qJILH7lNjrDmCQDvdxMfAUIv8KMNZOvrwAQ8i8//ntL9FflhOyMJ8OZSMBb8/AWXe3/5v5S20y3zCoZWKoQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openbsd-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-x64/-/openbsd-x64-0.28.2.tgz",
      "integrity": "sha512-QtiuPytchRyC4rwUKhexJdQKvDuZ6hWloi3igqPQNUJCS1/v9EiO3UTOXR6A3FoMo4fnAKbWJdqaIwhOzh8qEw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openharmony-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/openharmony-arm64/-/openharmony-arm64-0.28.2.tgz",
      "integrity": "sha512-WkhYDmpTjLvGlScA1rwjRUmhl4k8oXR3cIbtqWmELgU/dFeHHlEllxDvdWcNJV9rbzCexB5vz8gtNewWLgCT7Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/sunos-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/sunos-x64/-/sunos-x64-0.28.2.tgz",
      "integrity": "sha512-GPMSkTOtMnv2U2F8gxe4Io6qmVs+YKyp832Etqqxr0hFngmXQ3rzwytelm3GIn7T4VviRUlf3sOgBOiTdvaf7g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "sunos"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-arm64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-arm64/-/win32-arm64-0.28.2.tgz",
      "integrity": "sha512-PIhhEkE9uPBleRBrQEJpUn7MBnibZzbGzYWPmY3x+YoVg/95zbjB4CxPPOQ8l5tYYM4mMaCthF8/1DIfBQQyWQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-ia32": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-ia32/-/win32-ia32-0.28.2.tgz",
      "integrity": "sha512-YmJbfTlvU7Sdn9BB+4PRES4oB6pxgS37MAONj+hBr/cpXS1aBPKXxNnDbu+QCWPj0o9dgyxeq79g6c5P8KeuYA==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-x64": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-x64/-/win32-x64-0.28.2.tgz",
      "integrity": "sha512-5ebpxr3nWMzrL/rnUI755Jkuee0bHL/Gq0WTF9lvcpv73wAp5eu8MfBUgWK9bhWvZjj7yX8etf/8tI8Ney695g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@fontsource-variable/inter": {
      "version": "5.3.2",
      "resolved": "https://registry.npmjs.org/@fontsource-variable/inter/-/inter-5.3.2.tgz",
      "integrity": "sha512-uCZvVMkXSHx/ZIfx4ahVFFH1iyI+Lm2utPI5X12NXXfoAjWBm50tC6N9clm5vBrAl0Fm0sa5Vrnr1qYGcEs67A==",
      "license": "OFL-1.1",
      "funding": {
        "url": "https://github.com/sponsors/ayuhito"
      }
    },
    "node_modules/@img/colour": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@img/colour/-/colour-1.1.0.tgz",
      "integrity": "sha512-Td76q7j57o/tLVdgS746cYARfSyxk8iEfRxewL9h4OMzYhbW4TAcppl0mT4eyqXddh6L/jwoM75mo7ixa/pCeQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@img/sharp-darwin-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-arm64/-/sharp-darwin-arm64-0.35.6.tgz",
      "integrity": "sha512-KYADSb7k/uEBsH4qROTt7d3Kyw/6EhJ7U3cfAnS3lNLahelMWpLkCNkkYQEcC0fvo2B5v4zbRS+iNvcARKS57A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-arm64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-darwin-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-x64/-/sharp-darwin-x64-0.35.6.tgz",
      "integrity": "sha512-JmPryNzWaIMVgJp0wtGH9Cnzg2y9iZBCh0ZpydpjX81GrrJ6TV5fdZ2iqY/41dzXZNi7zUfNCrOEO/gyxb9WzA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-x64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-freebsd-wasm32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-freebsd-wasm32/-/sharp-freebsd-wasm32-0.35.6.tgz",
      "integrity": "sha512-LJKJXPzEEodPm/sxojGM3Hyw+ZRLEyiGWb7kbFSKp45Myu5z6Nz8AtXvPxRPYLqrovf57fVx2vMJjp8QpyK1kw==",
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "dependencies": {
        "@img/sharp-wasm32": "0.35.6"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-arm64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-arm64/-/sharp-libvips-darwin-arm64-1.3.5.tgz",
      "integrity": "sha512-MJiGpG6czDeMzK6UdnrrCLYJEouGtLtsqiZZK8MOk0i+GPuKQ+lcpt7Hdi28h5Q0PLGpgTSm1AdWtAxSn6CD+A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-x64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-x64/-/sharp-libvips-darwin-x64-1.3.5.tgz",
      "integrity": "sha512-jFJxbGYWkY2heVwjNBMGq0C3p/iXO185mnTXXHmMsSU++/gUJRKRaeyEkNXAMq4/G5S+0wgI9cgJi6uPI+N1xw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm/-/sharp-libvips-linux-arm-1.3.5.tgz",
      "integrity": "sha512-rxz62CIW3nu8nVQtjNzLsxU3I590vF3KyD5WIlGAxkFRAF8SRgCxuwJDxMUDFoRXDohHFuBO9l3KNOBY4FfPzQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm64/-/sharp-libvips-linux-arm64-1.3.5.tgz",
      "integrity": "sha512-uobFASVW42cKPBb+Vzk/ISzq9POzJ2BurZFvZqamTctzBxcAHc8mOBg3m+kxywHoDaOFziZeTg6uCcMv3s3vkA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-ppc64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-ppc64/-/sharp-libvips-linux-ppc64-1.3.5.tgz",
      "integrity": "sha512-GGNQrxW1GlzSrAYU1s0e6Uf8w24xefGnqxdeC5nebMq/3vG5zhn1nejvUOEmCP97K2W8OnE3jkz+mJiYZonR9g==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-riscv64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-riscv64/-/sharp-libvips-linux-riscv64-1.3.5.tgz",
      "integrity": "sha512-GPkVkpYZ0SUIntq4rVW5rdw9MDYCMHnRk4rk7jUb9kyBHaK4hZIyzaco5c4scbcOrihrx00ju2moYIVwaQb76g==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-s390x": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-s390x/-/sharp-libvips-linux-s390x-1.3.5.tgz",
      "integrity": "sha512-euEyiYAiYzQsQaMiD2ozdHIhv6z7zpQAQ/+DF4U+rK+WX5O/HOtoUG4gzE9RDG3SnH14fjmb0doIETOmSXIXnQ==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-x64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-x64/-/sharp-libvips-linux-x64-1.3.5.tgz",
      "integrity": "sha512-3VGDsRGFGVidz6AIeLWYxNlo6yZizVkEr0O3dgex6rsNHtCm6jgIj6bseSfOamn8Nq/Hcw6JZ9TxTT5ASjy+Sg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-arm64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-arm64/-/sharp-libvips-linuxmusl-arm64-1.3.5.tgz",
      "integrity": "sha512-9HL8D3phclHet2O7tYDc2iCvXWwK53K2Aq8vAhyRP0sGlaaPkNrjPSIHB0Zv70OV/k2XEOfM/R/TOQZf5YqTuA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-x64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-x64/-/sharp-libvips-linuxmusl-x64-1.3.5.tgz",
      "integrity": "sha512-jqKulDPZucLJvnGhItA8h48eIiV8NbN5pPhYfv2KOYAA7JhuKSLIyrkhXcSoOpeTGpp6M9ALEPWR3WSD1lWTFg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-linux-arm": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm/-/sharp-linux-arm-0.35.6.tgz",
      "integrity": "sha512-Bt+upJ9wz8U77LRFAX+Js8m4YV77rSJzQaproiujWp+iuGixrb5K7fiB45r4z6Ggr2bNKtwOTAAYz/QwfLtGjw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm64/-/sharp-linux-arm64-0.35.6.tgz",
      "integrity": "sha512-XcdFuf3VFqBnbe6GzK2HJVrm4qxZFjvVt7MUO3+kIY2vVVt92/6RgnFlyYPr2jIMMYh2L0u3y6Cu51W+vlDeXg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-ppc64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-ppc64/-/sharp-linux-ppc64-0.35.6.tgz",
      "integrity": "sha512-kjOL3DyNNtMZp/yMMNjak5F0LrAB0tdkI23mq5vLBqKBbT/z4+Xm3BIt588j/1OIuj2/zT37B6HuuL65KLDUJQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-ppc64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-riscv64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-riscv64/-/sharp-linux-riscv64-0.35.6.tgz",
      "integrity": "sha512-Py3xmzx9Kdfon125Y8mhUxty+8HT002EZvXpO/5ChlBUssL7/wTsdioqe90ssgcKUacBIY6XPWDCNy3ga3vO7g==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-riscv64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-s390x": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-s390x/-/sharp-linux-s390x-0.35.6.tgz",
      "integrity": "sha512-zaUowlVkx7BNhLh4FwTiR3rPK24BzgdS31V2FBdYZPVPqCjevlWj+UyoEvAjUEsaVAIBBWvJ3ykExLgMAIz/rQ==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-s390x": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-x64/-/sharp-linux-x64-0.35.6.tgz",
      "integrity": "sha512-z3/TzV7HWy04uyYKJwZPoUIbiKeFhDZCfDbnSs8QidcXNT+EIWm5TqveYCRqcpN3prdZsG4rp58ImdPZXmeKQQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-x64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linuxmusl-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-arm64/-/sharp-linuxmusl-arm64-0.35.6.tgz",
      "integrity": "sha512-1Zm1Fls7MArY5PYUDb9NXjm12oKCmhMoT0gd2u+gIzzXURtEe00Z7iBOYmgHmeSOk2vnQt1mQ73wvnRoWLT5Ag==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linuxmusl-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-x64/-/sharp-linuxmusl-x64-0.35.6.tgz",
      "integrity": "sha512-PW4giS1EckJ9xRssMaqByoapbipIlHqeisneFxzyMfe6DzWm7l0n7P/6pYXisNKVG0YCLpGi2O7SHlap0qn7Fg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-x64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-wasm32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-wasm32/-/sharp-wasm32-0.35.6.tgz",
      "integrity": "sha512-rHnklXQRJbyqcbSXK6mKSep9M9XM70xtiYQfwmlgzlWDgXutzvDXRL8Si2lYleuypW1VENqZoupsiKJEaS0kjg==",
      "dev": true,
      "license": "Apache-2.0 AND LGPL-3.0-or-later AND MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/runtime": "^1.11.3"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-webcontainers-wasm32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-webcontainers-wasm32/-/sharp-webcontainers-wasm32-0.35.6.tgz",
      "integrity": "sha512-N7Bw58M1wpNGLdW7i0PQ79Mrp9btFePJEee68kD1ucxBcMbEwbQHGrzClqDZ1S7eNDK5LuSqs661VwW9LilAlA==",
      "cpu": [
        "wasm32"
      ],
      "dev": true,
      "license": "Apache-2.0",
      "optional": true,
      "dependencies": {
        "@img/sharp-wasm32": "0.35.6"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-arm64/-/sharp-win32-arm64-0.35.6.tgz",
      "integrity": "sha512-KpzGhqW+gri4DQI2qWNSWFluXyX6Ads+9I+zAvfTzBJGPV77M8fx7pNSrt/U9LiYpgQwLFxINl0QpKckYD5h3A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-ia32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-ia32/-/sharp-win32-ia32-0.35.6.tgz",
      "integrity": "sha512-c/6yly6sQDY0C4f95WJ798K6pkzVETMrxCoWeaZAS7G/GKdQAgJXZZ410KhTle0xsmVYn1APJgiuSERRIgX4FQ==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-x64/-/sharp-win32-x64-0.35.6.tgz",
      "integrity": "sha512-EUgDbmorr4LYwGXHxhioVad3HkCu3kFVuuDzIQqEKrk6XwOCxXEIgqQchMdZpzfb1rnWLa/jDlC2ZLU5hz6zNQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/remapping": {
      "version": "2.3.5",
      "resolved": "https://registry.npmjs.org/@jridgewell/remapping/-/remapping-2.3.5.tgz",
      "integrity": "sha512-LI9u/+laYG4Ds1TDKSJW2YPrIlcVYOwi2fUC6xB43lueCjgxV4lffOCZCtYFiH6TNOX+tQKXx97T4IKHbhyHEQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.3.tgz",
      "integrity": "sha512-lhTtjtoEArWBjismtfS761S9Hlyn+nIZqOZVYoZ1Xn82PMNMVnk+jj/NhC4fAXGTs7ydONcJiR5vyQBTMDu27g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@nodelib/fs.scandir": {
      "version": "2.1.5",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.scandir/-/fs.scandir-2.1.5.tgz",
      "integrity": "sha512-vq24Bq3ym5HEQm2NKCr3yXDwjc7vTsEThRDnkp2DK9p1uqLR+DHurm/NOTo0KG7HYHU7eppKZj3MyqYuMBf62g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.stat": "2.0.5",
        "run-parallel": "^1.1.9"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/@nodelib/fs.stat": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.stat/-/fs.stat-2.0.5.tgz",
      "integrity": "sha512-RkhPPp2zrqDAQA/2jNhnztcPAlv64XdhIp7a7454A5ovI7Bukxgt7MX7udwAu3zg1DcpPU0rz3VV1SeaqvY4+A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/@nodelib/fs.walk": {
      "version": "1.2.8",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.walk/-/fs.walk-1.2.8.tgz",
      "integrity": "sha512-oGB+UxlgWcgQkgwo8GcEGwemoTFt3FIO9ababBmaGwXIoBKZ+GTy0pP185beGg7Llih/NSHSV2XAs1lnznocSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.scandir": "2.1.5",
        "fastq": "^1.6.0"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/@phosphor-icons/react": {
      "version": "2.1.10",
      "resolved": "https://registry.npmjs.org/@phosphor-icons/react/-/react-2.1.10.tgz",
      "integrity": "sha512-vt8Tvq8GLjheAZZYa+YG/pW7HDbov8El/MANW8pOAz4eGxrwhnbfrQZq0Cp4q8zBEu8NIhHdnr+r8thnfRSNYA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "peerDependencies": {
        "react": ">= 16.8",
        "react-dom": ">= 16.8"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.0.0-rc.3",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.0.0-rc.3.tgz",
      "integrity": "sha512-eybk3TjzzzV97Dlj5c+XrBFW57eTNhzod66y9HrBlzJ6NsCrWCp/2kaPS3K9wJmurBC0Tdw4yPjXKZqlznim3Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@rollup/rollup-android-arm-eabi": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm-eabi/-/rollup-android-arm-eabi-4.71.1.tgz",
      "integrity": "sha512-fjrqCsxCK3mDnavo+hryrEbNpQFq2OzxPdYRPbJMnZ6462VKyv2Y+z8fWh/CZq+ET/vFmluDCRn8qkxt3ZpPUQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-android-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm64/-/rollup-android-arm64-4.71.1.tgz",
      "integrity": "sha512-iKhyIycmVFTY0brmT7Ht/LzO4yUQQdKowWI7CXpjGXX4RmD7NpifO158LbEneDuOKVnjXCxbBahuNV/CG+oAdg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-android-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-x64/-/rollup-android-x64-4.71.1.tgz",
      "integrity": "sha512-73+KsBIRg5Q7C8G88LV4kyj5ZNKBa7iUim2/GwcsH3rCUIlDQSORU9DfPvjx2NZhVB1fQBoTxrVOUigS3jcjiQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-darwin-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-arm64/-/rollup-darwin-arm64-4.71.1.tgz",
      "integrity": "sha512-FHyAoBKingANmbD/b0Wjq9MxK4oy3x2j/0ewMthgyG06A44gb7h+BZIVw34hmSvlJdmjxYUWgHfqYSSzw6fqRQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@rollup/rollup-darwin-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-x64/-/rollup-darwin-x64-4.71.1.tgz",
      "integrity": "sha512-wliuy7lnWh/x108qibnsa/5uRLKSFUhglV9AKMl8yHCzTpINbj95QjfJXSzsWhrTQQj8mA82lBRukQazRxv3mA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@rollup/rollup-freebsd-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-arm64/-/rollup-freebsd-arm64-4.71.1.tgz",
      "integrity": "sha512-/xJZcBAzP+H60LJ4OjZDvsGUoPsDvGgLsabetXTxyiE7uyPSFEM58A0wCQVIWCBL3093xqQ3WQ+m0tVl4PvdrA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@rollup/rollup-freebsd-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-x64/-/rollup-freebsd-x64-4.71.1.tgz",
      "integrity": "sha512-NteDe2ZJQTNr9zGYnHn/RleLshjjlMp0/aaz9T7PTAl3KnDRx42iSXWqRZrDwJds05y9W3XnaqDii8sox/GAVQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm-gnueabihf": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-gnueabihf/-/rollup-linux-arm-gnueabihf-4.71.1.tgz",
      "integrity": "sha512-b3Ac6ceH7MONNLygO0hFACEfm+t4hfquu3Qo9i+Bq34l0Gg1zffBdcut639wx4UhISLnzr+wAN3BmmsWSJcYXw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm-musleabihf": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-musleabihf/-/rollup-linux-arm-musleabihf-4.71.1.tgz",
      "integrity": "sha512-ehe7bdOI3lF+t0A1MBfKmfJeB1MsA/+iu7NIGwijFRxfXHD018sfnpTSczhlejfeD5gor40jmgxveBdoaXxL4w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-gnu/-/rollup-linux-arm64-gnu-4.71.1.tgz",
      "integrity": "sha512-6Iwen4xKerrzWHUwwyxIERx8YiPce3KXD0buLNrhyx+ErEFBXS7B/c3sMA5q6C2LBy+Qh3G7SgN7wbWgN5QiOQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-musl/-/rollup-linux-arm64-musl-4.71.1.tgz",
      "integrity": "sha512-NA+pAfbiFwYlME7qE/BHKWht7/y3wCxpkwSmiJ5OW2+Ofux2hY0smWbSye42Dby8CggXHIDzghUfcI3cvjtSbg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-loong64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-gnu/-/rollup-linux-loong64-gnu-4.71.1.tgz",
      "integrity": "sha512-uJxkfNn9TprNzxdvn1E/0oaYzpAkeu9EfIGK6wsAiZj13Xc0neV3/pyBfGkXfF/Ay+le7qBjfhSMVk/V15X9Xw==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-loong64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-musl/-/rollup-linux-loong64-musl-4.71.1.tgz",
      "integrity": "sha512-Tzs+MKtKCwKcHLw1Sd3iRJxK3Lb2dqjbkhA2BPvTjph/UvRBhUwqOjo3hzLxT7j2gh87f1G72JGP0kD6x4KH6w==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-ppc64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-gnu/-/rollup-linux-ppc64-gnu-4.71.1.tgz",
      "integrity": "sha512-b8RrQWKF917qd6tiViqEiIJcEEKHKEoHhaErAwgCdyifYRmAZLG/FWyYGyTas0h6Q1lrU1OuSXqQLL1AzY544g==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-ppc64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-musl/-/rollup-linux-ppc64-musl-4.71.1.tgz",
      "integrity": "sha512-VVndaQZhb1ZSOuh/GeHqyRVJJ+ThYkLfY+drKgOuN6cMo1HTBcbLp5o5QiOXcIA87OpcHqqSLJjhOwKXaDSPVw==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-riscv64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-gnu/-/rollup-linux-riscv64-gnu-4.71.1.tgz",
      "integrity": "sha512-LehnrnI6x2L3afZPZltECU5TBDLR8SDqJ9HcgC2C9dsdDUZsaQUhcMiihSt0c13NLSmhStgA7ENT/jn1nMG8Kw==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-riscv64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-musl/-/rollup-linux-riscv64-musl-4.71.1.tgz",
      "integrity": "sha512-20fj2AMKQkY20lD4aS12UndiHHAoruJLRPzeGWAOjXWC7OAMNpXkC3Q1bX9vc2KaoHY7z9URHY0lahp5PEGBTg==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-s390x-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-s390x-gnu/-/rollup-linux-s390x-gnu-4.71.1.tgz",
      "integrity": "sha512-HyuWTKxamkXkIsl3tubGd+lrxr3popiJ3v96hYBCHLPTbwGymjVD4d/TC5I6K61R9nxX74L92heFu0lub0s6uA==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-x64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-gnu/-/rollup-linux-x64-gnu-4.71.1.tgz",
      "integrity": "sha512-fY3Xg/5OXMbBVGsVkXfHE5qrVeKOFX02+VXhrU0mYXO2583c4cXYaXYpFLuhNFmuXt2xjff074Vwptb3SrojVg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-x64-musl": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-musl/-/rollup-linux-x64-musl-4.71.1.tgz",
      "integrity": "sha512-XnU6zgMUGg/Wz17ByU7nvBv2ZZ+ckf4dbjlNHf6VoQGOq/B3/w27KOCE9tAHNdnmV79YnfNpxQc1f8bq34k3Ow==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-openbsd-x64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openbsd-x64/-/rollup-openbsd-x64-4.71.1.tgz",
      "integrity": "sha512-zXNu7ZFZpjvGblDH2urAm9Ued6wgY7lULgJ6iQQXljIuT96MkR7aouORtKhq873VWoNwzEMfIA3l2aD9fKSJPQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ]
    },
    "node_modules/@rollup/rollup-openharmony-arm64": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openharmony-arm64/-/rollup-openharmony-arm64-4.71.1.tgz",
      "integrity": "sha512-qOCv9tnXy1SMLkojF1h4hLTZB02CorS3mKzN+a7/q5g7iqZBdVTXzlDk/6yPzvJdaMmamRGLnc+O5kx9ulmcPQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ]
    },
    "node_modules/@rollup/rollup-win32-arm64-msvc": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-arm64-msvc/-/rollup-win32-arm64-msvc-4.71.1.tgz",
      "integrity": "sha512-VDXSfAHbFtFCVAUSxktlj5fjQEjoEfyp4+waR1t/AGV71hJrm/EFT2q2GwExhS7MZ7nFljMPZnld/WBTKBXePQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-ia32-msvc": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-ia32-msvc/-/rollup-win32-ia32-msvc-4.71.1.tgz",
      "integrity": "sha512-auU34+gvKT+xKM3Z82q3wpBgQwVsD+XGKt7A66tuLZ126vcmrEDHEKK8ml3OOTGai9bnuqcg8z2jngv9e9nSHw==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-x64-gnu": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-gnu/-/rollup-win32-x64-gnu-4.71.1.tgz",
      "integrity": "sha512-1/uH2o6WnCEvlNDy58H1bxR6MCFECfBxKPTenBgnVoG5EhC15xjsRYiDri+lnZXdxLMNJ2pSEDH85tML5S9WAA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-x64-msvc": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-msvc/-/rollup-win32-x64-msvc-4.71.1.tgz",
      "integrity": "sha512-YYcodNoko0rmfbnCZIy5m9TXIHNy1c5AxtQBANLZqvUQCVY5EmV4rZNQes15IIk/xJg9ISV0FVie4IzdWTOe8Q==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@types/babel__core": {
      "version": "7.20.5",
      "resolved": "https://registry.npmjs.org/@types/babel__core/-/babel__core-7.20.5.tgz",
      "integrity": "sha512-qoQprZvz5wQFJwMDqeseRXWv3rqMvhgpbXFfVyWhbx9X47POIA6i/+dXefEmZKoAgOaTdaIgNSMqMIU61yRyzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.20.7",
        "@babel/types": "^7.20.7",
        "@types/babel__generator": "*",
        "@types/babel__template": "*",
        "@types/babel__traverse": "*"
      }
    },
    "node_modules/@types/babel__generator": {
      "version": "7.27.1",
      "resolved": "https://registry.npmjs.org/@types/babel__generator/-/babel__generator-7.27.1.tgz",
      "integrity": "sha512-KQmpJ5FrfariHVkTg8oN3AGmEaJLXXLLHain6TMy2Y6P+Lak/Kjro0TZUsclHnNYxZVr9d96aPVJ4dj6nTQh2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.0.0"
      }
    },
    "node_modules/@types/babel__template": {
      "version": "7.4.4",
      "resolved": "https://registry.npmjs.org/@types/babel__template/-/babel__template-7.4.4.tgz",
      "integrity": "sha512-h/NUaSyG5EyxBIp8YRxo4RMe2/qQgvyowRwVMzhYhBCONbW8PUsg4lkFMrhgZhUe5z3L3MiLDuvyJ/CaPa2A8A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.1.0",
        "@babel/types": "^7.0.0"
      }
    },
    "node_modules/@types/babel__traverse": {
      "version": "7.28.0",
      "resolved": "https://registry.npmjs.org/@types/babel__traverse/-/babel__traverse-7.28.0.tgz",
      "integrity": "sha512-8PvcXf70gTDZBgt9ptxJ8elBeBjcLOAcOtoO/mPJjtji1+CdGbHgm77om1GrsPxsiE+uXIpNSK64UYaIwQXd4Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.28.2"
      }
    },
    "node_modules/@types/estree": {
      "version": "1.0.11",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.11.tgz",
      "integrity": "sha512-YBdNe5JcjYR0sPhJW1QIeRCmI11YhYvaRuGCs9+WCeTTb+Yhb2BE2XMe5/wAqF10FK5g3+q1PDhQABfT7aX0gg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@vitejs/plugin-react": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/@vitejs/plugin-react/-/plugin-react-5.2.0.tgz",
      "integrity": "sha512-YmKkfhOAi3wsB1PhJq5Scj3GXMn3WvtQ/JC0xoopuHoXSdmtdStOpFrYaT1kie2YgFBcIe64ROzMYRjCrYOdYw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.29.0",
        "@babel/plugin-transform-react-jsx-self": "^7.27.1",
        "@babel/plugin-transform-react-jsx-source": "^7.27.1",
        "@rolldown/pluginutils": "1.0.0-rc.3",
        "@types/babel__core": "^7.20.5",
        "react-refresh": "^0.18.0"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "peerDependencies": {
        "vite": "^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0 || ^8.0.0"
      }
    },
    "node_modules/any-promise": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/any-promise/-/any-promise-1.3.0.tgz",
      "integrity": "sha512-7UvmKalWRt1wgjL1RrGxoSJW/0QZFIegpeGvZG9kjp8vrRu55XTHbwnqq2GpXm9uLbcuhxm3IqX9OB4MZR1b2A==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/anymatch": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/anymatch/-/anymatch-3.1.3.tgz",
      "integrity": "sha512-KMReFUr0B4t+D+OBkjR3KYqvocp2XaSzO55UcB6mgQMd3KbcE+mWTyvVV7D/zsdEbNnV6acZUutkiHQXvTr1Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "normalize-path": "^3.0.0",
        "picomatch": "^2.0.4"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/arg": {
      "version": "5.0.2",
      "resolved": "https://registry.npmjs.org/arg/-/arg-5.0.2.tgz",
      "integrity": "sha512-PYjyFOLKQ9y57JvQ6QLo8dAgNqswh8M1RMJYdQduT6xbWSgK36P/Z/v+p888pM69jMMfS8Xd8F6I1kQ/I9HUGg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/autoprefixer": {
      "version": "10.7.1",
      "resolved": "https://registry.npmjs.org/autoprefixer/-/autoprefixer-10.7.1.tgz",
      "integrity": "sha512-31gytPEDUG/d6BMWYKP32EyyLmA0fxcR1sRuLsaOXrxq4qNVFcRLx9SUuWRqqoNzpynlxcyDHvCuOMjnWNJ9mQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/autoprefixer"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "browserslist": "^4.29.6",
        "caniuse-lite": "^1.0.30001828",
        "fraction.js": "^5.3.4",
        "picocolors": "^1.1.1",
        "postcss-value-parser": "^4.2.0"
      },
      "bin": {
        "autoprefixer": "bin/autoprefixer"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      },
      "peerDependencies": {
        "postcss": "^8.1.0"
      }
    },
    "node_modules/axe-core": {
      "version": "4.14.1",
      "resolved": "https://registry.npmjs.org/axe-core/-/axe-core-4.14.1.tgz",
      "integrity": "sha512-FHfa+lmNjQZfJz1q8wKqIDwC6DExcHt/pkjNQb09a3NPjCKg2rhu5qb2S4r76ASyFNNtuFooJpZe37OgudVGtQ==",
      "dev": true,
      "license": "MPL-2.0",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/baseline-browser-mapping": {
      "version": "2.11.45",
      "resolved": "https://registry.npmjs.org/baseline-browser-mapping/-/baseline-browser-mapping-2.11.45.tgz",
      "integrity": "sha512-jGxu1T0sEMbUclTZUWjvzFS07g157xXDJsNtift5Tj/j1anqGYRDV9YriaNBWImKyzOMvKS4VLP7azfl4D4gWQ==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "baseline-browser-mapping": "dist/cli.cjs"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/binary-extensions": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/binary-extensions/-/binary-extensions-2.3.0.tgz",
      "integrity": "sha512-Ceh+7ox5qe7LJuLHoY0feh3pHuUDHAcRUeyL2VYghZwfpkNIy/+8Ocg0a3UuSoYzavmylwuLWQOf3hl0jjMMIw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/braces": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/braces/-/braces-3.0.3.tgz",
      "integrity": "sha512-yQbXgO/OSZVD2IsiLlro+7Hf6Q18EJrKSEsdoMzKePKXct3gvD8oLcOQdIzGupr5Fj+EDe8gO/lxc1BzfMpxvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fill-range": "^7.1.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/browserslist": {
      "version": "4.29.6",
      "resolved": "https://registry.npmjs.org/browserslist/-/browserslist-4.29.6.tgz",
      "integrity": "sha512-CmVVIQ3RVc5HxYEc9X84GvxK/C8C1wH8TlKAiO7uTxF8PDwt7r8t9Qk3J9NkMOVzX5O/HbLv3yzxZg9HPrnI9w==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "baseline-browser-mapping": "^2.11.37",
        "caniuse-lite": "^1.0.30001826",
        "electron-to-chromium": "^1.5.486",
        "node-releases": "^2.0.64",
        "update-browserslist-db": "^1.4.0"
      },
      "bin": {
        "browserslist": "cli.js"
      },
      "engines": {
        "node": "^6 || ^7 || ^8 || ^9 || ^10 || ^11 || ^12 || >=13.7"
      }
    },
    "node_modules/camelcase-css": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/camelcase-css/-/camelcase-css-2.0.1.tgz",
      "integrity": "sha512-QOSvevhslijgYwRx6Rv7zKdMF8lbRmx+uQGx2+vDc+KI/eBnsy9kit5aj23AgGu3pa4t9AgwbnXWqS+iOY+2aA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/caniuse-lite": {
      "version": "1.0.30001835",
      "resolved": "https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001835.tgz",
      "integrity": "sha512-IG9v1v4TDMba/t3JZ1D1z1N+t2WIkFg3OnHbYwKR0tgbFbDK86BjYKUF1tPV4AzSESzvrSEDCPHvNs6oL5oyww==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/caniuse-lite"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "CC-BY-4.0"
    },
    "node_modules/chokidar": {
      "version": "3.6.0",
      "resolved": "https://registry.npmjs.org/chokidar/-/chokidar-3.6.0.tgz",
      "integrity": "sha512-7VT13fmjotKpGipCW9JEQAusEPE+Ei8nl6/g4FBAmIm0GOOLMua9NDDo/DWp0ZAxCr3cPq5ZpBqmPAQgDda2Pw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "anymatch": "~3.1.2",
        "braces": "~3.0.2",
        "glob-parent": "~5.1.2",
        "is-binary-path": "~2.1.0",
        "is-glob": "~4.0.1",
        "normalize-path": "~3.0.0",
        "readdirp": "~3.6.0"
      },
      "engines": {
        "node": ">= 8.10.0"
      },
      "funding": {
        "url": "https://paulmillr.com/funding/"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/chokidar/node_modules/glob-parent": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz",
      "integrity": "sha512-AOIgSQCepiJYwP3ARnGx+5VnTu2HBYdzbGP45eLw1vr3zB3vZLeyed1sC9hnbcOc9/SrMyM5RPQrkGz4aS9Zow==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/commander": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/commander/-/commander-4.1.1.tgz",
      "integrity": "sha512-NOKm8xhkzAjzFx8B2v5OAHT+u5pRQc2UCa2Vq9jYL/31o2wi9mxBA7LIFs3sV5VSC49z6pEhfbMULvShKj26WA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/convert-source-map": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/convert-source-map/-/convert-source-map-2.0.0.tgz",
      "integrity": "sha512-Kvp459HrV2FEJ1CAsi1Ku+MY3kasH19TFykTz2xWmMeq6bk2NU3XXvfJ+Q61m0xktWwt+1HSYf3JZsTms3aRJg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/cookie": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/cookie/-/cookie-1.1.1.tgz",
      "integrity": "sha512-ei8Aos7ja0weRpFzJnEA9UHJ/7XQmqglbRwnf2ATjcB9Wq874VKH9kfjjirM6UhU2/E5fFYadylyhFldcqSidQ==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/didyoumean": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/didyoumean/-/didyoumean-1.2.2.tgz",
      "integrity": "sha512-gxtyfqMg7GKyhQmb056K7M3xszy/myH8w+B4RT+QXBQsvAOdc3XymqDDPHx1BgPgsdAA5SIifona89YtRATDzw==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/dlv": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/dlv/-/dlv-1.1.3.tgz",
      "integrity": "sha512-+HlytyjlPKnIG8XuRG8WvmBP8xs8P71y+SKKS6ZXWoEgLuePxtDoUEiH7WkdePWrQ5JBpE6aoVqfZfJUQkjXwA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/electron-to-chromium": {
      "version": "1.5.513",
      "resolved": "https://registry.npmjs.org/electron-to-chromium/-/electron-to-chromium-1.5.513.tgz",
      "integrity": "sha512-JVZ/CPo464h3W7kSoNzxEa4ddkBcHN+7g7Fb0TggXL/pWBDrAVqs01AH3eYrvUIsRxARl05Y2C42QYVVqFgYvA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/esbuild": {
      "version": "0.28.2",
      "resolved": "https://registry.npmjs.org/esbuild/-/esbuild-0.28.2.tgz",
      "integrity": "sha512-HKVLS8dvII+xoKW9kmqxbRKrnWEXfJJr/FZhhJmiqIB0e053QNYFqOBouTMO/k5sID4MvCiUCvv8b9M4h32wIA==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "bin": {
        "esbuild": "bin/esbuild"
      },
      "engines": {
        "node": ">=18"
      },
      "optionalDependencies": {
        "@esbuild/aix-ppc64": "0.28.2",
        "@esbuild/android-arm": "0.28.2",
        "@esbuild/android-arm64": "0.28.2",
        "@esbuild/android-x64": "0.28.2",
        "@esbuild/darwin-arm64": "0.28.2",
        "@esbuild/darwin-x64": "0.28.2",
        "@esbuild/freebsd-arm64": "0.28.2",
        "@esbuild/freebsd-x64": "0.28.2",
        "@esbuild/linux-arm": "0.28.2",
        "@esbuild/linux-arm64": "0.28.2",
        "@esbuild/linux-ia32": "0.28.2",
        "@esbuild/linux-loong64": "0.28.2",
        "@esbuild/linux-mips64el": "0.28.2",
        "@esbuild/linux-ppc64": "0.28.2",
        "@esbuild/linux-riscv64": "0.28.2",
        "@esbuild/linux-s390x": "0.28.2",
        "@esbuild/linux-x64": "0.28.2",
        "@esbuild/netbsd-arm64": "0.28.2",
        "@esbuild/netbsd-x64": "0.28.2",
        "@esbuild/openbsd-arm64": "0.28.2",
        "@esbuild/openbsd-x64": "0.28.2",
        "@esbuild/openharmony-arm64": "0.28.2",
        "@esbuild/sunos-x64": "0.28.2",
        "@esbuild/win32-arm64": "0.28.2",
        "@esbuild/win32-ia32": "0.28.2",
        "@esbuild/win32-x64": "0.28.2"
      }
    },
    "node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/fast-glob": {
      "version": "3.3.3",
      "resolved": "https://registry.npmjs.org/fast-glob/-/fast-glob-3.3.3.tgz",
      "integrity": "sha512-7MptL8U0cqcFdzIzwOTHoilX9x5BrNqye7Z/LuC7kCMRio1EMSyqRK3BEAUD7sXRq4iT4AzTVuZdhgQ2TCvYLg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.stat": "^2.0.2",
        "@nodelib/fs.walk": "^1.2.3",
        "glob-parent": "^5.1.2",
        "merge2": "^1.3.0",
        "micromatch": "^4.0.8"
      },
      "engines": {
        "node": ">=8.6.0"
      }
    },
    "node_modules/fast-glob/node_modules/glob-parent": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz",
      "integrity": "sha512-AOIgSQCepiJYwP3ARnGx+5VnTu2HBYdzbGP45eLw1vr3zB3vZLeyed1sC9hnbcOc9/SrMyM5RPQrkGz4aS9Zow==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/fastq": {
      "version": "1.20.5",
      "resolved": "https://registry.npmjs.org/fastq/-/fastq-1.20.5.tgz",
      "integrity": "sha512-+dv5giXJKX0KDuv811PTv40wzmuwvan6gane0VJdtiThfHRFUzPIKp+Q9e1kT/oanUDCgj7ppIp8X2E2JWt8KQ==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "reusify": "^1.0.4"
      }
    },
    "node_modules/fill-range": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz",
      "integrity": "sha512-YsGpe3WHLK8ZYi4tWDg2Jy3ebRz2rXowDxnld4bkQB00cc/1Zw9AWnC0i9ztDJitivtQvaI9KaLyKrc+hBW0yg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "to-regex-range": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/fraction.js": {
      "version": "5.3.4",
      "resolved": "https://registry.npmjs.org/fraction.js/-/fraction.js-5.3.4.tgz",
      "integrity": "sha512-1X1NTtiJphryn/uLQz3whtY6jK3fTqoE3ohKs0tT+Ujr1W59oopxmoEh7Lu5p6vBaPbgoM0bzveAW4Qi5RyWDQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "*"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/rawify"
      }
    },
    "node_modules/framer-motion": {
      "version": "12.43.0",
      "resolved": "https://registry.npmjs.org/framer-motion/-/framer-motion-12.43.0.tgz",
      "integrity": "sha512-1eaL3RvR/kAlbG7UYcpMptEyzPoENO0c6w7ZnB3/hh2vSAz/6uGAFn6fdoqTBguNstf3MsFhJHsD/0DHiclG+g==",
      "license": "MIT",
      "dependencies": {
        "motion-dom": "^12.43.0",
        "motion-utils": "^12.39.0",
        "tslib": "^2.4.0"
      },
      "peerDependencies": {
        "@emotion/is-prop-valid": "*",
        "react": "^18.0.0 || ^19.0.0",
        "react-dom": "^18.0.0 || ^19.0.0"
      },
      "peerDependenciesMeta": {
        "@emotion/is-prop-valid": {
          "optional": true
        },
        "react": {
          "optional": true
        },
        "react-dom": {
          "optional": true
        }
      }
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/gensync": {
      "version": "1.0.0-beta.2",
      "resolved": "https://registry.npmjs.org/gensync/-/gensync-1.0.0-beta.2.tgz",
      "integrity": "sha512-3hN7NaskYvMDLQY55gnW3NQ+mesEAepTqlg+VEbj7zzqEMBVNhzcGYYeqFo/TlYz6eQiFcp1HcsCZO+nGgS8zg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/glob-parent": {
      "version": "6.0.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-6.0.2.tgz",
      "integrity": "sha512-XxwI8EOhVQgWp6iDL+3b0r86f4d6AX6zSU55HfB4ydCEuXLXc5FcYeOu+nnGftS4TEju/11rt4KJPTMgbfmv4A==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.3"
      },
      "engines": {
        "node": ">=10.13.0"
      }
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/is-binary-path": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/is-binary-path/-/is-binary-path-2.1.0.tgz",
      "integrity": "sha512-ZMERYes6pDydyuGidse7OsHxtbI7WVeUEozgR/g7rd0xUimYNlvZRE/K2MgZTjWy725IfelLeVcEM97mmtRGXw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "binary-extensions": "^2.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/is-core-module": {
      "version": "2.19.0",
      "resolved": "https://registry.npmjs.org/is-core-module/-/is-core-module-2.19.0.tgz",
      "integrity": "sha512-9RFA8t3DI4yJRmG7MC+rbUmT7pRwW+YdIUdHqSmXgsjNdFNRqqWmlZm8iVxqL6SvuGXFK+MUhGZVPa68KUbZHw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "hasown": "^2.0.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/is-extglob": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz",
      "integrity": "sha512-SbKbANkN603Vi4jEZv49LeVJMn4yGwsbzZworEoyEiutsN3nJYdbO36zfhGJ6QEDpOZIFkDtnq5JRxmvl3jsoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-glob": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz",
      "integrity": "sha512-xelSayHH36ZgE7ZWhli7pW34hNbNl8Ojv5KVmkJD4hBdD3th8Tfk9vYasLM+mXWOZhFkgZfxhLSnrwRr4elSSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-extglob": "^2.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-number": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz",
      "integrity": "sha512-41Cifkg6e8TylSpdtTpeLVMqvSBEVzTttHvERD741+pnZ8ANv0004MRL43QKPDlK9cGvNp6NZWZUBlbGXYxxng==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/jiti": {
      "version": "1.21.7",
      "resolved": "https://registry.npmjs.org/jiti/-/jiti-1.21.7.tgz",
      "integrity": "sha512-/imKNG4EbWNrVjoNC/1H5/9GFy+tqjGBHCaSsN+P2RnPqjsLmv6UD3Ej+Kj8nBWaRAwyk7kK5ZUc+OEatnTR3A==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jiti": "bin/jiti.js"
      }
    },
    "node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jsesc": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/jsesc/-/jsesc-3.1.0.tgz",
      "integrity": "sha512-/sM3dO2FOzXjKQhJuo0Q173wf2KOo8t4I8vHy6lF9poUp7bKT0/NHE8fPX23PwfhnykfqnC2xRxOnVw5XuGIaA==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jsesc": "bin/jsesc"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/json5": {
      "version": "2.2.3",
      "resolved": "https://registry.npmjs.org/json5/-/json5-2.2.3.tgz",
      "integrity": "sha512-XmOWe7eyHYH14cLdVPoyg+GOH3rYX++KpzrylJwSW98t3Nk+U8XOl8FWKOgwtzdb8lXGf6zYwDUzeHMWfxasyg==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "json5": "lib/cli.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/lilconfig": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/lilconfig/-/lilconfig-3.1.5.tgz",
      "integrity": "sha512-aRAOI9Ia43ygL4o1EOmC/sc/0OFxrm7qcQngiIyWaqVnSnz932ybJ07zyCcgMNGSDP8Yxaf88Xj1zHEXmvQ4SA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/antonk52"
      }
    },
    "node_modules/lines-and-columns": {
      "version": "1.2.4",
      "resolved": "https://registry.npmjs.org/lines-and-columns/-/lines-and-columns-1.2.4.tgz",
      "integrity": "sha512-7ylylesZQ/PV29jhEDl3Ufjo6ZX7gCqJr5F7PKrqc93v7fzSymt1BpwEU8nAUXs8qzzvqhbjhK5QZg6Mt/HkBg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/lru-cache": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-5.1.1.tgz",
      "integrity": "sha512-KpNARQA3Iwv+jTA0utUVVbrh+Jlrr1Fv0e56GGzAFOXN7dk/FviaDW8LHmK52DlcH4WP2n6gI8vN1aesBFgo9w==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "yallist": "^3.0.2"
      }
    },
    "node_modules/merge2": {
      "version": "1.4.1",
      "resolved": "https://registry.npmjs.org/merge2/-/merge2-1.4.1.tgz",
      "integrity": "sha512-8q7VEgMJW4J8tcfVPy8g09NcQwZdbwFEqhe/WZkoIzjn/3TGDwtOCYtXGxA3O8tPzpczCCDgv+P2P5y00ZJOOg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/micromatch": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/micromatch/-/micromatch-4.0.8.tgz",
      "integrity": "sha512-PXwfBhYu0hBCPw8Dn0E+WDYb7af3dSLVWKi3HGv84IdF4TyFoC0ysxFd0Goxw7nSv4T/PzEJQxsYsEiFCKo2BA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "braces": "^3.0.3",
        "picomatch": "^2.3.1"
      },
      "engines": {
        "node": ">=8.6"
      }
    },
    "node_modules/motion-dom": {
      "version": "12.43.0",
      "resolved": "https://registry.npmjs.org/motion-dom/-/motion-dom-12.43.0.tgz",
      "integrity": "sha512-azKON4d9S65PEoFUiQTMTgPheEmzf2QngdRc50AKfJp9Q9mmcBVw22c8eMq9k8kxOFHdL7+WZY7N/5F/lwiDag==",
      "license": "MIT",
      "dependencies": {
        "motion-utils": "^12.39.0"
      }
    },
    "node_modules/motion-utils": {
      "version": "12.39.0",
      "resolved": "https://registry.npmjs.org/motion-utils/-/motion-utils-12.39.0.tgz",
      "integrity": "sha512-8nadJAJjTtqRkmRF36FoJTrywK9nnFmnPwnSMyxaOCU7GDjN9RTMJIxx9De8ErM+vpPhMccr/6fo5WciyQLnMQ==",
      "license": "MIT"
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/mz": {
      "version": "2.7.0",
      "resolved": "https://registry.npmjs.org/mz/-/mz-2.7.0.tgz",
      "integrity": "sha512-z81GNO7nnYMEhrGh9LeymoE4+Yr0Wn5McHIZMK5cfQCl+NDX08sCZgUc9/6MHni9IWuFLm1Z3HTCXu2z9fN62Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "any-promise": "^1.0.0",
        "object-assign": "^4.0.1",
        "thenify-all": "^1.0.0"
      }
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/node-releases": {
      "version": "2.0.70",
      "resolved": "https://registry.npmjs.org/node-releases/-/node-releases-2.0.70.tgz",
      "integrity": "sha512-y/7KPRPlbPTIQqq+nXYiP3FPcnKP/9jGrMDENgjy72T2S6XhtnSjry0wbQhi7h/CR5BuR5Q4gN7zURnq9BEWIA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/normalize-path": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/normalize-path/-/normalize-path-3.0.0.tgz",
      "integrity": "sha512-6eZs5Ls3WtCisHWp9S2GUy8dqkpGi4BVSz3GaqiE6ezub0512ESztXUwUB6C6IKbQkY2Pnb/mD4WYojCRwcwLA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/object-assign": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/object-assign/-/object-assign-4.1.1.tgz",
      "integrity": "sha512-rJgTQnkUnH1sFw8yT6VSU3zD3sWmu6sZhIseY8VX+GRu3P6F7Fu+JNDoXfklElbLJSnc3FUQHVe4cU5hj+BcUg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/object-hash": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/object-hash/-/object-hash-3.0.0.tgz",
      "integrity": "sha512-RSn9F68PjH9HqtltsSnqYC1XXoWe9Bju5+213R98cNGttag9q9yAOTzdbsqvIa7aNm5WffBZFpWYr2aWrklWAw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/path-parse": {
      "version": "1.0.7",
      "resolved": "https://registry.npmjs.org/path-parse/-/path-parse-1.0.7.tgz",
      "integrity": "sha512-LDJzPVEEEPR+y48z93A0Ed0yXb8pAByGWo/k5YYdYgpY2/2EsOsksJrq7lOHxryrVOn1ejG6oAp8ahvOIQD8sw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/pirates": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/pirates/-/pirates-4.0.7.tgz",
      "integrity": "sha512-TfySrs/5nm8fQJDcBDuUng3VOUKsd7S+zqvbOTiGXHfxX4wK31ard+hoNuvkicM/2YFzlpDgABOevKSsB4G/FA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/playwright": {
      "version": "1.66.1",
      "resolved": "https://registry.npmjs.org/playwright/-/playwright-1.66.1.tgz",
      "integrity": "sha512-dc9JMi1mUPTn0lNKkxLZQBFbFV3pU2xJjjCKx6mNi20ipII36WjWGsf+Yh/J7HrL5dxl4QtR3G892K/FLabMPw==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "playwright-core": "1.66.1"
      },
      "bin": {
        "playwright": "cli.js"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/playwright-core": {
      "version": "1.66.1",
      "resolved": "https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.1.tgz",
      "integrity": "sha512-lP5efAl+gYWinAxY57w9Nmrx84KG5xTxwNkMp+wygEFVXHLLjSIoVqRqW0DgJlLcTdr4qOKjyiyMb3tLHxJBAg==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "playwright-core": "cli.js"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.35",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.35.tgz",
      "integrity": "sha512-BcO2AITrmcLMT9E6ePMePF2b8zIO3bDQrwcojnCZFncJ0V5cdITS09TOST7mj1wm/lCCMPmwkYUX3kY5zdLifA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.3.0"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/postcss-import": {
      "version": "15.1.0",
      "resolved": "https://registry.npmjs.org/postcss-import/-/postcss-import-15.1.0.tgz",
      "integrity": "sha512-hpr+J05B2FVYUAXHeK1YyI267J/dDDhMU6B6civm8hSY1jYJnBXxzKDKDswzJmtLHryrjhnDjqqp/49t8FALew==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "postcss-value-parser": "^4.0.0",
        "read-cache": "^1.0.0",
        "resolve": "^1.1.7"
      },
      "engines": {
        "node": ">=14.0.0"
      },
      "peerDependencies": {
        "postcss": "^8.0.0"
      }
    },
    "node_modules/postcss-js": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/postcss-js/-/postcss-js-4.1.0.tgz",
      "integrity": "sha512-oIAOTqgIo7q2EOwbhb8UalYePMvYoIeRY2YKntdpFQXNosSu3vLrniGgmH9OKs/qAkfoj5oB3le/7mINW1LCfw==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "camelcase-css": "^2.0.1"
      },
      "engines": {
        "node": "^12 || ^14 || >= 16"
      },
      "peerDependencies": {
        "postcss": "^8.4.21"
      }
    },
    "node_modules/postcss-load-config": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/postcss-load-config/-/postcss-load-config-6.0.1.tgz",
      "integrity": "sha512-oPtTM4oerL+UXmx+93ytZVN82RrlY/wPUV8IeDxFrzIjXOLF1pN+EmKPLbubvKHT2HC20xXsCAH2Z+CKV6Oz/g==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "lilconfig": "^3.1.1"
      },
      "engines": {
        "node": ">= 18"
      },
      "peerDependencies": {
        "jiti": ">=1.21.0",
        "postcss": ">=8.0.9",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "jiti": {
          "optional": true
        },
        "postcss": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/postcss-nested": {
      "version": "6.2.0",
      "resolved": "https://registry.npmjs.org/postcss-nested/-/postcss-nested-6.2.0.tgz",
      "integrity": "sha512-HQbt28KulC5AJzG+cZtj9kvKB93CFCdLvog1WFLf1D+xmMvPGlBstkpTEZfK5+AN9hfJocyBFCNiqyS48bpgzQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "postcss-selector-parser": "^6.1.1"
      },
      "engines": {
        "node": ">=12.0"
      },
      "peerDependencies": {
        "postcss": "^8.2.14"
      }
    },
    "node_modules/postcss-selector-parser": {
      "version": "6.1.6",
      "resolved": "https://registry.npmjs.org/postcss-selector-parser/-/postcss-selector-parser-6.1.6.tgz",
      "integrity": "sha512-BK87/Qgti3DIcgS2PaCVoteFIkjIFvCJBizZDIVSjdlFNg4Jv+SRqbN2JONb/qQUH4ZFqfXYF+izg15W2HVRvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "util-deprecate": "^1.0.2"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/postcss-value-parser": {
      "version": "4.2.0",
      "resolved": "https://registry.npmjs.org/postcss-value-parser/-/postcss-value-parser-4.2.0.tgz",
      "integrity": "sha512-1NNCs6uurfkVbeXG4S8JFT9t19m45ICnif8zWLd5oPSZ50QnwMfK+H3jv408d4jw/7Bttv5axS5IiHoLaVNHeQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/prettier": {
      "version": "3.10.3",
      "resolved": "https://registry.npmjs.org/prettier/-/prettier-3.10.3.tgz",
      "integrity": "sha512-BTnIlluKDaNehpeqxmLdnGWzqQymkp9A7bk0oPcKBeXaTGreVa0Kc/Wmu/T1baKNCbxvDPBVCaRP4ZGCfL16QA==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "prettier": "bin/prettier.cjs"
      },
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/prettier/prettier?sponsor=1"
      }
    },
    "node_modules/queue-microtask": {
      "version": "1.2.3",
      "resolved": "https://registry.npmjs.org/queue-microtask/-/queue-microtask-1.2.3.tgz",
      "integrity": "sha512-NuaNSa6flKT5JaSYQzJok04JzTL1CA6aGhv5rfLW3PgqA+M2ChpZQnAC8h8i4ZFkBS8X5RqkDBHA7r4hej3K9A==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/react": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react/-/react-19.3.1.tgz",
      "integrity": "sha512-QNhWdt7nrgVWWQG58QuGsAR3jv3Hbe4mb4vz7w2csnHavciZJgda1CPNaldF6eVxv90ud3jUXpKlHL69gO38yw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react-dom/-/react-dom-19.3.1.tgz",
      "integrity": "sha512-Y0bARz53lhEC1NMCASs0/j+faB/zqt3R8hpvg1e8+61ZVJ4UL0UdC4cBbXfZMcIuhrfgeILTLe+ZeBCavQPtKQ==",
      "license": "MIT",
      "dependencies": {
        "scheduler": "^0.28.0"
      },
      "peerDependencies": {
        "react": "^19.3.1"
      }
    },
    "node_modules/react-refresh": {
      "version": "0.18.0",
      "resolved": "https://registry.npmjs.org/react-refresh/-/react-refresh-0.18.0.tgz",
      "integrity": "sha512-QgT5//D3jfjJb6Gsjxv0Slpj23ip+HtOpnNgnb2S5zU3CB26G/IDPGoy4RJB42wzFE46DRsstbW6tKHoKbhAxw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-router": {
      "version": "7.18.8",
      "resolved": "https://registry.npmjs.org/react-router/-/react-router-7.18.8.tgz",
      "integrity": "sha512-LnPnMZTy6gMR7HWjFAC30coppvwdLOfLgjG0qCkagWg5lc6mwlZngf1UxIW4iONj/DM91q+uttSr4w298Jytsw==",
      "license": "MIT",
      "dependencies": {
        "cookie": "^1.0.1",
        "set-cookie-parser": "^2.6.0"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "@types/react": ">=18",
        "react": ">=18",
        "react-dom": ">=18"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        },
        "react-dom": {
          "optional": true
        }
      }
    },
    "node_modules/react-router-dom": {
      "version": "7.18.8",
      "resolved": "https://registry.npmjs.org/react-router-dom/-/react-router-dom-7.18.8.tgz",
      "integrity": "sha512-tBoMzcF25ShzymD2MtGwU7DZ08PXebgwGbHXS2VZS13Y0Ghm0K0cKxire4/WFaPxcZlpNFJNpa4byabt6l1sAQ==",
      "license": "MIT",
      "dependencies": {
        "react-router": "7.18.8"
      },
      "engines": {
        "node": ">=20.0.0"
      },
      "peerDependencies": {
        "react": ">=18",
        "react-dom": ">=18"
      }
    },
    "node_modules/read-cache": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/read-cache/-/read-cache-1.0.2.tgz",
      "integrity": "sha512-/peqiBB/n07gQGLsWaHho3WfvUyRscw0gYTsEFMhrIe/nWLkYaf5SbKYjGYqtRV3aPwykJgF2VEMo1ac4bnsGA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/readdirp": {
      "version": "3.6.0",
      "resolved": "https://registry.npmjs.org/readdirp/-/readdirp-3.6.0.tgz",
      "integrity": "sha512-hOS089on8RduqdbhvQ5Z37A0ESjsqz6qnRcffsMU3495FuTdqSm+7bhJ29JvIOsBDEEnan5DPu9t3To9VRlMzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "picomatch": "^2.2.1"
      },
      "engines": {
        "node": ">=8.10.0"
      }
    },
    "node_modules/resolve": {
      "version": "1.22.14",
      "resolved": "https://registry.npmjs.org/resolve/-/resolve-1.22.14.tgz",
      "integrity": "sha512-1ZjYvR9sbkiwC5+9QHetqW5HmA2pHRMaoupD01t2HlYnV/vydC2zPwLixhsMieSWVZt0JJRg5LVIk0Ow1D/TrA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "is-core-module": "^2.18.0",
        "path-parse": "^1.0.7",
        "supports-preserve-symlinks-flag": "^1.0.0"
      },
      "bin": {
        "resolve": "bin/resolve"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/reusify": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/reusify/-/reusify-1.1.0.tgz",
      "integrity": "sha512-g6QUff04oZpHs0eG5p83rFLhHeV00ug/Yf9nZM6fLeUrPguBTkTQOdpAWWspMh55TZfVQDPaN3NQJfbVRAxdIw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "iojs": ">=1.0.0",
        "node": ">=0.10.0"
      }
    },
    "node_modules/rollup": {
      "version": "4.71.1",
      "resolved": "https://registry.npmjs.org/rollup/-/rollup-4.71.1.tgz",
      "integrity": "sha512-5Wu/klxqKQmw8Nm0fihfD8bLQjvHMxaqp1sfJlfWg1mMkKpHcvxeBte2r3Jl1H9Dedm+BheVRtF6Arfsy0+0AQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/estree": "^1.0.11"
      },
      "bin": {
        "rollup": "dist/bin/rollup"
      },
      "engines": {
        "node": ">=18.0.0",
        "npm": ">=8.0.0"
      },
      "optionalDependencies": {
        "@rollup/rollup-android-arm-eabi": "4.71.1",
        "@rollup/rollup-android-arm64": "4.71.1",
        "@rollup/rollup-android-x64": "4.71.1",
        "@rollup/rollup-darwin-arm64": "4.71.1",
        "@rollup/rollup-darwin-x64": "4.71.1",
        "@rollup/rollup-freebsd-arm64": "4.71.1",
        "@rollup/rollup-freebsd-x64": "4.71.1",
        "@rollup/rollup-linux-arm-gnueabihf": "4.71.1",
        "@rollup/rollup-linux-arm-musleabihf": "4.71.1",
        "@rollup/rollup-linux-arm64-gnu": "4.71.1",
        "@rollup/rollup-linux-arm64-musl": "4.71.1",
        "@rollup/rollup-linux-loong64-gnu": "4.71.1",
        "@rollup/rollup-linux-loong64-musl": "4.71.1",
        "@rollup/rollup-linux-ppc64-gnu": "4.71.1",
        "@rollup/rollup-linux-ppc64-musl": "4.71.1",
        "@rollup/rollup-linux-riscv64-gnu": "4.71.1",
        "@rollup/rollup-linux-riscv64-musl": "4.71.1",
        "@rollup/rollup-linux-s390x-gnu": "4.71.1",
        "@rollup/rollup-linux-x64-gnu": "4.71.1",
        "@rollup/rollup-linux-x64-musl": "4.71.1",
        "@rollup/rollup-openbsd-x64": "4.71.1",
        "@rollup/rollup-openharmony-arm64": "4.71.1",
        "@rollup/rollup-win32-arm64-msvc": "4.71.1",
        "@rollup/rollup-win32-ia32-msvc": "4.71.1",
        "@rollup/rollup-win32-x64-gnu": "4.71.1",
        "@rollup/rollup-win32-x64-msvc": "4.71.1",
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/run-parallel": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/run-parallel/-/run-parallel-1.2.0.tgz",
      "integrity": "sha512-5l4VyZR86LZ/lDxZTR6jqL8AFE2S0IFLMP26AbjsLVADxHdhB/c0GUsH+y39UfCi3dzz8OlQuPmnaJOMoDHQBA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "queue-microtask": "^1.2.2"
      }
    },
    "node_modules/scheduler": {
      "version": "0.28.0",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.28.0.tgz",
      "integrity": "sha512-juorfCmIkIw8tT+p5BXSm6PJjQF/ycEYmKyzURCIt/RaZIhL+PulbQ9Yu2z1HdOJDdqDTlxA1+xKBmHXJsczAw==",
      "license": "MIT"
    },
    "node_modules/semver": {
      "version": "6.3.2",
      "resolved": "https://registry.npmjs.org/semver/-/semver-6.3.2.tgz",
      "integrity": "sha512-GYrCADwpu6yV5OAvchkQ27Z5wwMxWAEMg5NNWjyHh/5DboFFqbdbvYNIvZouQpxXyeMPoTOh0vdPYKlf0ZswdQ==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      }
    },
    "node_modules/set-cookie-parser": {
      "version": "2.7.3",
      "resolved": "https://registry.npmjs.org/set-cookie-parser/-/set-cookie-parser-2.7.3.tgz",
      "integrity": "sha512-irZHtTqurLna57KQG/s+fzOwv/J6XSH4cs8M/vsrY3uCaQ3S6+QJguAH0WdN47SXlk82voMZ4naWMQf8fdEoIg==",
      "license": "MIT"
    },
    "node_modules/sharp": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/sharp/-/sharp-0.35.6.tgz",
      "integrity": "sha512-6MTx2/BiKtKIqmYG49Rovjaw9pSk/CM8w4Dy6gMCPFKw+ZpK/icwIJQnEGlkIzCR+HS4arUBzxNM6sE9CgNyeA==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@img/colour": "^1.1.0",
        "detect-libc": "^2.1.2",
        "semver": "^7.8.6"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-darwin-arm64": "0.35.6",
        "@img/sharp-darwin-x64": "0.35.6",
        "@img/sharp-freebsd-wasm32": "0.35.6",
        "@img/sharp-libvips-darwin-arm64": "1.3.5",
        "@img/sharp-libvips-darwin-x64": "1.3.5",
        "@img/sharp-libvips-linux-arm": "1.3.5",
        "@img/sharp-libvips-linux-arm64": "1.3.5",
        "@img/sharp-libvips-linux-ppc64": "1.3.5",
        "@img/sharp-libvips-linux-riscv64": "1.3.5",
        "@img/sharp-libvips-linux-s390x": "1.3.5",
        "@img/sharp-libvips-linux-x64": "1.3.5",
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.5",
        "@img/sharp-libvips-linuxmusl-x64": "1.3.5",
        "@img/sharp-linux-arm": "0.35.6",
        "@img/sharp-linux-arm64": "0.35.6",
        "@img/sharp-linux-ppc64": "0.35.6",
        "@img/sharp-linux-riscv64": "0.35.6",
        "@img/sharp-linux-s390x": "0.35.6",
        "@img/sharp-linux-x64": "0.35.6",
        "@img/sharp-linuxmusl-arm64": "0.35.6",
        "@img/sharp-linuxmusl-x64": "0.35.6",
        "@img/sharp-webcontainers-wasm32": "0.35.6",
        "@img/sharp-win32-arm64": "0.35.6",
        "@img/sharp-win32-ia32": "0.35.6",
        "@img/sharp-win32-x64": "0.35.6"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        }
      }
    },
    "node_modules/sharp/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.3.0.tgz",
      "integrity": "sha512-pdUVfIWcK0kCgK831ibqkZDcL7I9zljjOu0TQFnA+fiQ6y1CYqYB7RkTOHHO45FGMg5P/Mvk/+4ToQ7gAYAL5Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/sucrase": {
      "version": "3.35.1",
      "resolved": "https://registry.npmjs.org/sucrase/-/sucrase-3.35.1.tgz",
      "integrity": "sha512-DhuTmvZWux4H1UOnWMB3sk0sbaCVOoQZjv8u1rDoTV0HTdGem9hkAZtl4JZy8P2z4Bg0nT+YMeOFyVr4zcG5Tw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.2",
        "commander": "^4.0.0",
        "lines-and-columns": "^1.1.6",
        "mz": "^2.7.0",
        "pirates": "^4.0.1",
        "tinyglobby": "^0.2.11",
        "ts-interface-checker": "^0.1.9"
      },
      "bin": {
        "sucrase": "bin/sucrase",
        "sucrase-node": "bin/sucrase-node"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      }
    },
    "node_modules/supports-preserve-symlinks-flag": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/supports-preserve-symlinks-flag/-/supports-preserve-symlinks-flag-1.0.0.tgz",
      "integrity": "sha512-ot0WnXS9fgdkgIcePe6RHNk1WA8+muPa6cSjeR3V8K27q9BB1rTE3R1p7Hv0z1ZyAc8s6Vvv8DIyWf681MAt0w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/tailwindcss": {
      "version": "3.4.19",
      "resolved": "https://registry.npmjs.org/tailwindcss/-/tailwindcss-3.4.19.tgz",
      "integrity": "sha512-3ofp+LL8E+pK/JuPLPggVAIaEuhvIz4qNcf3nA1Xn2o/7fb7s/TYpHhwGDv1ZU3PkBluUVaF8PyCHcm48cKLWQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@alloc/quick-lru": "^5.2.0",
        "arg": "^5.0.2",
        "chokidar": "^3.6.0",
        "didyoumean": "^1.2.2",
        "dlv": "^1.1.3",
        "fast-glob": "^3.3.2",
        "glob-parent": "^6.0.2",
        "is-glob": "^4.0.3",
        "jiti": "^1.21.7",
        "lilconfig": "^3.1.3",
        "micromatch": "^4.0.8",
        "normalize-path": "^3.0.0",
        "object-hash": "^3.0.0",
        "picocolors": "^1.1.1",
        "postcss": "^8.4.47",
        "postcss-import": "^15.1.0",
        "postcss-js": "^4.0.1",
        "postcss-load-config": "^4.0.2 || ^5.0 || ^6.0",
        "postcss-nested": "^6.2.0",
        "postcss-selector-parser": "^6.1.2",
        "resolve": "^1.22.8",
        "sucrase": "^3.35.0"
      },
      "bin": {
        "tailwind": "lib/cli.js",
        "tailwindcss": "lib/cli.js"
      },
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/thenify": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/thenify/-/thenify-3.3.1.tgz",
      "integrity": "sha512-RVZSIV5IG10Hk3enotrhvz0T9em6cyHBLkH/YAZuKqd8hRkKhSfCGIcP2KUY0EPxndzANBmNllzWPwak+bheSw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "any-promise": "^1.0.0"
      }
    },
    "node_modules/thenify-all": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/thenify-all/-/thenify-all-1.6.0.tgz",
      "integrity": "sha512-RNxQH/qI8/t3thXJDwcstUO4zeqo64+Uy/+sNVRBx4Xn2OX+OZ9oP+iJnNFqplFra2ZUVeKCSa2oVWi3T4uVmA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "thenify": ">= 3.1.0 < 4"
      },
      "engines": {
        "node": ">=0.8"
      }
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/tinyglobby/node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/tinyglobby/node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/to-regex-range": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz",
      "integrity": "sha512-65P7iz6X5yEr1cwcgvQxbbIw7Uk3gOy5dIdtZ4rDveLqhrdJP+Li/Hx6tyK0NEb+2GCyneCMJiGqrADCSNk8sQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-number": "^7.0.0"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/ts-interface-checker": {
      "version": "0.1.13",
      "resolved": "https://registry.npmjs.org/ts-interface-checker/-/ts-interface-checker-0.1.13.tgz",
      "integrity": "sha512-Y/arvbn+rrz3JCKl9C4kVNfTfSm2/mEp5FSz5EsZSANGPSlQrpRI5M4PKF+mJnE52jOO90PnPSc3Ur3bTQw0gA==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/tslib": {
      "version": "2.9.1",
      "resolved": "https://registry.npmjs.org/tslib/-/tslib-2.9.1.tgz",
      "integrity": "sha512-a4Ux9VKuIMHsOS7ENbEq6hK2ZGYIT27Rtl0E4eD9KqwxhKiQeMZE/9xb3IdYwWaSOyIBQLExhQgXDTYoiCxnWA==",
      "license": "0BSD"
    },
    "node_modules/update-browserslist-db": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/update-browserslist-db/-/update-browserslist-db-1.4.0.tgz",
      "integrity": "sha512-WPJuOnjI9FWDct4fB+ej4Mz8opLaw5CDcZ2t44tFZ0vIQVYWzBhWR3mkixuUj/A7+vY4V9+ApOZ2YYLwdgq46w==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "escalade": "^3.2.0",
        "picocolors": "^1.1.1"
      },
      "bin": {
        "update-browserslist-db": "cli.js"
      },
      "peerDependencies": {
        "browserslist": ">= 4.21.0"
      }
    },
    "node_modules/util-deprecate": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/util-deprecate/-/util-deprecate-1.0.2.tgz",
      "integrity": "sha512-EPD5q1uXyFxJpCrLnCc1nHnq3gOa6DZBocAIiI2TaSCA7VCJ1UJDMagCzIkXNsUYfD1daK//LTEQ8xiIbrHtcw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/vite": {
      "version": "7.3.8",
      "resolved": "https://registry.npmjs.org/vite/-/vite-7.3.8.tgz",
      "integrity": "sha512-3tTi78MAKhVk9h+YZVXMQ8POmneJuE97QUPAWtJghHzhH7BAyiqQOC2KZh1DWOsu/USB2cRXhznPByaabvYXfw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "esbuild": "^0.27.0 || ^0.28.0",
        "fdir": "^6.5.0",
        "picomatch": "^4.0.3",
        "postcss": "^8.5.6",
        "rollup": "^4.43.0",
        "tinyglobby": "^0.2.15"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3"
      },
      "peerDependencies": {
        "@types/node": "^20.19.0 || >=22.12.0",
        "jiti": ">=1.21.0",
        "less": "^4.0.0",
        "lightningcss": "^1.21.0",
        "sass": "^1.70.0",
        "sass-embedded": "^1.70.0",
        "stylus": ">=0.54.8",
        "sugarss": "^5.0.0",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "lightningcss": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/vite/node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/vite/node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/yallist": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/yallist/-/yallist-3.1.1.tgz",
      "integrity": "sha512-a4UGQaWPH59mOXUYnAG2ewncQS4i4F43Tv3JoAM+s2VDAmS9NsK8GpDMLrCHPksFT7h3K6TOoUNn2pb7RoXx4g==",
      "dev": true,
      "license": "ISC"
    }
  }
}

````

## vite.config.js

Coordina percorso base e compilazione client e server con Vite.

````js
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { settings } from './scripts/settings.mjs'
export default defineConfig(({ isSsrBuild }) => ({
  base: settings().base,
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  publicDir: isSsrBuild ? false : 'public',
  build: {
    outDir: isSsrBuild ? '.ssr' : '.pages-stage',
    target: 'es2022',
    assetsInlineLimit: 0,
    ssrEmitAssets: false,
    rollupOptions: { output: isSsrBuild ? { entryFileNames: 'render.mjs' } : {} },
  },
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
}))

````

## tailwind.config.js

Mantiene font, token dei colori e scansione dei componenti JSX.

````js
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'Inter Fallback', 'system-ui', 'sans-serif'] },
      colors: { ink: '#000000', paper: '#F5F5F5', accent: '#F54B32', soft: '#E9E9E9' },
    },
  },
  plugins: [],
}

````

## postcss.config.js

Applica Tailwind e Autoprefixer allo stesso foglio di stile.

````js
export default { plugins: { tailwindcss: {}, autoprefixer: {} } }

````

## index.html

Definisce lingua, viewport, font prioritario e punti di inserimento dell’HTML statico.

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#F5F5F5">
<link rel="icon" type="image/svg+xml" href="%BASE_URL%sign.svg">
<link rel="manifest" href="%BASE_URL%generated/site.webmanifest">
<link rel="preload" href="%BASE_URL%generated/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<!--portfolio-head-->
</head>
<body>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>

````

## public/sign.svg

Riprende il segno radiale della hero come favicon locale.

````svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><path d="M80 5V155M5 80H155M27 27L133 133M133 27L27 133" stroke="#F54B32" stroke-width="22" fill="none"/></svg>

````

## src/App.jsx

Definisce il layout condiviso, il singolo main, navigazione, focus, recupero e stato 404.

````jsx
import { Component, useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import usePageTitle from './hooks/usePageTitle'
import { lookup } from './utils/routes'
import config from './utils/site'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Work, { ProjectDetail } from './components/Work'
import Bio from './pages/Bio'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import Footer from './components/Footer'
import NotFound from './pages/NotFound'
function View({ page }) {
  if (page.project) return <ProjectDetail project={page.project} />
  switch (page.path) {
    case '/':
      return <Home />
    case '/projects/':
      return <Work archive />
    case '/bio/':
      return <Bio />
    case '/contact/':
      return <Contact />
    case '/legal/':
      return <Legal />
    default:
      return <NotFound />
  }
}
export class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <main className="site-container page-shell" id="main">
        <h1 className="type-section">This page could not load.</h1>
        <a href={config.base} className="text-link">
          Return home
        </a>
      </main>
    ) : (
      this.props.children
    )
  }
}
export default function App() {
  const location = useLocation()
  const page = lookup(location.pathname)
  const action = useNavigationType()
  const previous = useRef(null)
  usePageTitle(page)
  useEffect(() => {
    const before = previous.current
    previous.current = location
    if (before?.key === location.key) return
    if (
      before &&
      before.pathname === location.pathname &&
      before.hash === location.hash &&
      location.search !== before.search
    )
      return
    const hash = location.hash.slice(1) || location.state?.scrollTo
    if (!before && !hash) return
    if (before && before.pathname !== location.pathname)
      document.getElementById('main')?.setAttribute('data-transition', '')
    const frame = requestAnimationFrame(() => {
      const back = action === 'POP' && before && lookup(before.pathname).project
      const target =
        (back && document.getElementById('card-' + back.slug)) ||
        (hash && document.getElementById(hash)) ||
        document.getElementById('main')
      if (!target) return
      target.focus({ preventScroll: true })
      if (target.id === 'main') window.scrollTo(0, 0)
      else target.scrollIntoView({ block: back ? 'center' : 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location, action])
  return (
    <>
      <Navbar page={page} />
      <main id="main" tabIndex={-1} key={page.path}>
        <View page={page} />
      </main>
      <Footer />
    </>
  )
}

````

## src/components/ClientsMarquee.jsx

Visualizza collaboratori tramite nomi o loghi e offre tre percorsi di contatto.

````jsx
import { useState } from 'react'
import { clients } from '../data/clients'
import { intents } from '../utils/site'
import Media from './ui/Media'
import { Action, Index } from './ui/Actions'
import useMotionPref from '../hooks/useMotionPref'
import Tape from './Tape'
export default function ClientsMarquee() {
  const reduce = useMotionPref()
  const [play, setPlay] = useState(false)
  const moving = play && !reduce
  const names = clients.map((c) => (
    <li key={c.id}>
      <Media
        file={'Logo' + c.id + '.webp'}
        sizes="180px"
        alt={c.name}
        fallback={<span>{c.name}</span>}
      />
    </li>
  ))
  return (
    <>
      <section className="clients-section site-container studio-section">
        <Index number="05" name="Collaborations" detail="Clients" />
        <div className="split-heading">
          <h2 className="type-display">
            Selected clients
            <span aria-hidden className="hero-period">
              .
            </span>
          </h2>
          {!reduce && (
            <button
              type="button"
              aria-pressed={moving}
              className="text-link"
              onClick={() => setPlay(!play)}
            >
              {moving ? 'Pause and show all' : 'Play client reel'}
            </button>
          )}
        </div>
        <div className="client-window">
          <div data-paused={!moving} className={moving ? 'marquee-track' : 'static-logos'}>
            <ul>{names}</ul>
            {moving && <ul aria-hidden>{names}</ul>}
          </div>
        </div>
      </section>
      <section className="cta-section on-accent" aria-labelledby="cta-title">
        <Tape />
        <div className="site-container studio-section">
          <Index number="06" name="Contact" detail="Enquiries" />
          <h2 className="type-display" id="cta-title">
            Let’s work together.
          </h2>
          <div className="intent-links">
            {intents.map(([key, title]) => (
              <Action key={key} to={'/contact/?intent=' + key}>
                {title}
              </Action>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

````

## src/components/Cursor.jsx

Limita l’effetto ai lavori e alle periferiche precise. Rimuove i listener allo smontaggio.

````jsx
import { useEffect, useRef } from 'react'
import { useMotionValueEvent, useMotionValue, useSpring } from 'framer-motion'
export default function Cursor() {
  const el = useRef(null)
  const x = useMotionValue(-100),
    y = useMotionValue(-100)
  const spring = { stiffness: 700, damping: 40, mass: 0.4 }
  const sx = useSpring(x, spring),
    sy = useSpring(y, spring)
  useEffect(() => {
    const node = el.current
    const hide = () => {
      node.hidden = true
    }
    function move(e) {
      const label =
        e.pointerType === 'mouse' &&
        e.target instanceof Element &&
        e.target.closest('[data-cursor]')?.dataset.cursor
      if (!label) {
        hide()
        return
      }
      x.set(e.clientX + 18)
      y.set(e.clientY + 16)
      if (node.textContent !== label) node.textContent = label
      node.hidden = false
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', hide)
    window.addEventListener('scroll', hide, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', hide)
      window.removeEventListener('scroll', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [x, y])
  const paint = () => {
    if (el.current) el.current.style.transform = 'translate3d(' + sx.get() + 'px,' + sy.get() + 'px,0)'
  }
  useMotionValueEvent(sx, 'change', paint)
  useMotionValueEvent(sy, 'change', paint)
  return <span ref={el} hidden aria-hidden className="cursor-ring" />
}

````

## src/components/Footer.jsx

Riunisce navigazione, licenze, credito, riduzione del movimento e ritorno in alto.

````jsx
import { ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { ArrowUp } from '@phosphor-icons/react'
import config, { NAME, LINKS, SOCIALS, VAT, EMAIL } from '../utils/site'
import useMotionPref, { useMotionOff, setMotionOff } from '../hooks/useMotionPref'
import { Action } from './ui/Actions'
import { useReady } from '../hooks/useReady'
export default function Footer() {
  const reduce = useMotionPref(),
    off = useMotionOff(),
    ready = useReady()
  function top() {
    document.getElementById('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }
  return (
    <footer className="site-footer on-dark">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <p className="nav-wordmark">
              alberto scalia<span className="wordmark-mark">.</span>
            </p>
            <p>Visual Designer</p>
            {EMAIL && (
              <a href={'mailto:' + EMAIL} className="text-link">
                {EMAIL}
              </a>
            )}
          </div>
          <nav aria-labelledby="footer-index">
            <h2 className="type-meta" id="footer-index">
              Index
            </h2>
            {LINKS.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
            <Link to="/legal/">Privacy &amp; credits</Link>
          </nav>
          <div>
            <h2 className="type-meta" id="footer-social">
              Elsewhere
            </h2>
            <ul aria-labelledby="footer-social">
              {SOCIALS.map((s) => (
                <li key={s.href}>
                  <a target="_blank" rel="noopener noreferrer" href={s.href}>
                    {s.name} <ArrowUpRight aria-hidden size={16} className="inline-block" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-baseline">
          <p>
            © {config.year} {NAME} · P.IVA {VAT}
          </p>
          {ready && (
            <>
              <button
                className="motion-toggle"
                type="button"
                aria-pressed={off}
                onClick={() => setMotionOff(!off)}
              >
                Reduce motion <span aria-hidden>{off ? 'On' : reduce ? 'System' : 'Off'}</span>
              </button>
              <Action type="button" icon={ArrowUp} onClick={top}>
                Back to top
              </Action>
            </>
          )}
        </div>
      </div>
    </footer>
  )
}

````

## src/components/Guides.jsx

Disegna le guide del monogramma senza esporre elementi decorativi ai lettori di schermo.

````jsx
export default function Guides({ className = '' }) {
  return (
    <div aria-hidden className={'guides ' + className}>
      {[1, 2, 3, 4].map((n) => (
        <i key={n} />
      ))}
    </div>
  )
}

````

## src/components/HeroParallax.jsx

Rende subito visibili titolo, specializzazioni e collegamenti del primo schermo.

````jsx
import { ArrowDown } from '@phosphor-icons/react'
import { Action } from './ui/Actions'
import LocalTime from './LocalTime'
export default function HeroParallax() {
  return (
    <section className="site-container folio-hero" aria-labelledby="hero-title">
      <div className="folio-hero-top type-meta">
        <span>Independent designer</span>
        <LocalTime className="folio-hero-edition" />
        <span className="availability">Open to work</span>
      </div>
      <div className="folio-hero-composition">
        <h1 id="hero-title" className="folio-title">
          <span>Visual </span>
          <span>
            Designer
            <span aria-hidden className="hero-period">
              .
            </span>
          </span>
        </h1>
        <div className="folio-hero-side">
          <svg aria-hidden focusable="false" className="folio-sign" viewBox="0 0 160 160">
            <path
              d="M80 5V155M5 80H155M27 27L133 133M133 27L27 133"
              fill="none"
              stroke="currentColor"
              strokeWidth="22"
            />
          </svg>
          <div className="folio-disciplines type-meta">
            <span>01 / Editorial design</span>
            <span>02 / Brand &amp; packaging</span>
            <span>03 / Digital interfaces</span>
          </div>
        </div>
      </div>
      <div className="folio-hero-bottom">
        <p className="folio-payoff">
          From the printed page
          <br />
          to the screen.
        </p>
        <p className="folio-hero-intro">
          I’m Alberto Scalia. I design books, identities, packaging and interfaces that help people find
          their way through complex information.
        </p>
        <div className="folio-hero-actions">
          <Action to="/#work" primary icon={ArrowDown}>
            Explore my work
          </Action>
          <Action to="/bio/">About me</Action>
        </div>
      </div>
    </section>
  )
}

````

## src/components/LocalTime.jsx

Aggiorna il fuso italiano soltanto a pagina visibile e dopo il montaggio.

````jsx
import { useEffect, useState } from 'react'
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Rome',
  hour: '2-digit',
  minute: '2-digit',
})
export default function LocalTime({ className = '' }) {
  const [now, set] = useState(null)
  useEffect(() => {
    let timer
    function sync() {
      clearTimeout(timer)
      if (document.hidden) return
      set(new Date())
      timer = setTimeout(sync, 60010 - (Date.now() % 60000))
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return (
    <span className={'local-time ' + className}>
      Italy
      {now && (
        <>
          {' '}
          / <time dateTime={now.toISOString()}>{clock.format(now)}</time>
        </>
      )}
    </span>
  )
}

````

## src/components/Magnetic.jsx

Sposta leggermente la sola icona, mantenendo stabile il bersaglio del controllo.

````jsx
import { useRef } from 'react'
import useMotionPref from '../hooks/useMotionPref'
export default function Magnetic({ children, strength = 0.16 }) {
  const ref = useRef(null)
  const reduce = useMotionPref()
  const reset = () => {
    ref.current.style.transform = ''
  }
  function move(e) {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const bound = (v) => Math.min(5, Math.max(-5, v * strength))
    ref.current.style.transform = `translate(${bound(e.clientX - r.left - r.width / 2)}px,${bound(e.clientY - r.top - r.height / 2)}px)`
  }
  return (
    <span className="inline-flex" onPointerMove={move} onPointerCancel={reset} onPointerLeave={reset}>
      <span ref={ref} className="magnetic" key={String(reduce)}>
        {children}
      </span>
    </span>
  )
}

````

## src/components/Manifesto.jsx

Collega ciascuna disciplina al filtro con i corrispondenti progetti.

````jsx
import { disciplines } from '../data/projects'
import { Action, Index } from './ui/Actions'
import Reveal from './Reveal'
function DisciplineSign({ number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
      focusable="false"
      className="folio-discipline-sign"
      stroke="currentColor"
      strokeWidth="4"
    >
      {number === '01' ? (
        <>
          <rect x="11" y="13" width="78" height="74" />
          <path d="M50 13V87M20 25H41M20 36H41M20 47H41M59 60H80M59 71H80" />
          <rect x="59" y="23" width="21" height="25" fill="currentColor" stroke="none" />
        </>
      ) : number === '02' ? (
        <>
          <path d="M50 8 88 30 88 71 50 93 12 71 12 30Z M12 30 50 51 88 30M50 51V93M31 19 69 41" />
        </>
      ) : (
        <>
          <rect x="9" y="13" width="82" height="74" rx="4" />
          <path d="M9 29H91M24 13V29M23 45H45V72H23ZM54 45H77M54 55H77M54 65H69" />
        </>
      )}
    </svg>
  )
}

export default function Manifesto() {
  return (
    <section className="site-container studio-section folio-expertise" aria-labelledby="approach-title">
      <Index number="03" name="Expertise" detail="Disciplines" />
      <h2 id="approach-title" className="type-display">
        How I work
        <span className="hero-period" aria-hidden>
          .
        </span>
      </h2>
      <div className="folio-disciplines-grid">
        {[disciplines[1], disciplines[2], disciplines[0]].map((d, i) => (
          <Reveal as="article" className="folio-discipline-card" key={d.id}>
            <DisciplineSign number={'0' + (i + 1)} />
            <h3 className="type-project">{d.label}</h3>
            <p className="reading-copy">{d.copy}</p>
            <Action to={'/projects/?discipline=' + d.id}>
              View {d.id === 'ui' ? 'digital' : d.id} work
            </Action>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

````

## src/components/Navbar.jsx

Gestisce navigazione desktop e mobile, skip link e caricamento del cursore su richiesta.

````jsx
import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, List } from '@phosphor-icons/react'
import { LINKS, NAME } from '../utils/site'
import RollText from './RollText'
import Modal from './ui/Modal'
import useMotionPref from '../hooks/useMotionPref'
import { useReady } from '../hooks/useReady'
const Cursor = lazy(() => import('./Cursor'))
export default function Navbar({ page }) {
  const [open, setOpen] = useState(false)
  const [fine, setFine] = useState(false)
  const ready = useReady()
  const reduce = useMotionPref()
  const { key } = useLocation()
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    const desktop = matchMedia('(min-width: 48rem)')
    const pointer = matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => {
      if (desktop.matches) setOpen(false)
      setFine(pointer.matches)
    }
    update()
    desktop.addEventListener('change', update)
    pointer.addEventListener('change', update)
    return () => {
      desktop.removeEventListener('change', update)
      pointer.removeEventListener('change', update)
    }
  }, [])
  const links = LINKS.slice(1).map(([to, label], i) => (
    <Link
      key={to}
      to={to}
      onClick={() => setOpen(false)}
      aria-current={page.path === to ? 'page' : page.project && i === 0 ? 'location' : undefined}
      className={i === 2 ? 'nav-contact' : 'nav-link'}
    >
      <RollText>{label}</RollText>
      {i === 2 && <ArrowUpRight size={19} weight="bold" aria-hidden />}
    </Link>
  ))
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById('main')
          main?.focus({ preventScroll: true })
          window.scrollTo(0, 0)
        }}
      >
        Skip to content
      </a>
      <header className="site-nav">
        <nav aria-label="Main" className="site-container nav-inner">
          <Link
            to="/"
            className="nav-wordmark"
            aria-label={NAME + ', home'}
            aria-current={page.path === '/' ? 'page' : undefined}
          >
            alberto scalia<span className="wordmark-mark">.</span>
          </Link>
          <div className="desktop-nav-links">{links}</div>
          {ready ? (
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
            >
              Menu <List aria-hidden size={24} />
            </button>
          ) : (
            <Link to="/projects/" className="menu-toggle">
              Projects
            </Link>
          )}
        </nav>
        <div className="progress" aria-hidden />
      </header>
      <Modal id="mobile-menu" title="Menu" open={open} onClose={() => setOpen(false)}>
        <nav aria-label="Mobile">{links}</nav>
      </Modal>
      {fine && !reduce && (
        <Suspense fallback={null}>
          <Cursor key={key} />
        </Suspense>
      )}
    </>
  )
}

````

## src/components/Reveal.jsx

Limita le entrate alle sezioni inizialmente fuori campo e rimuove l’osservatore.

````jsx
import { useEffect, useRef } from 'react'
import useMotionPref from '../hooks/useMotionPref'
export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, ...rest }) {
  const ref = useRef(null)
  const reduce = useMotionPref()
  useEffect(() => {
    const el = ref.current
    if (
      reduce ||
      !('IntersectionObserver' in window) ||
      !el.animate ||
      el.getBoundingClientRect().top < innerHeight
    )
      return
    let animation
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (!el.matches(':focus-within'))
        animation = el.animate(
          [
            { transform: 'translateY(12px)', opacity: 0.82 },
            { transform: 'none', opacity: 1 },
          ],
          {
            easing: 'cubic-bezier(.16,1,.3,1)',
            duration: 420,
            delay: Math.max(0, Math.min(delay * 1000, 120)),
          },
        )
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      animation?.cancel()
    }
  }, [reduce, delay])
  return (
    <Tag ref={ref} className={'reveal ' + className} {...rest}>
      {children}
    </Tag>
  )
}

````

## src/components/RollText.jsx

Evita che le copie visive delle etichette vengano annunciate due volte.

````jsx
export default function RollText({ children, className = '' }) {
  return (
    <span className={'roll-text ' + className}>
      <span className="roll-text-primary">{children}</span>
      <span className="roll-text-copy" aria-hidden>
        {children}
      </span>
    </span>
  )
}

````

## src/components/Stats.jsx

Mostra le cifre coerenti con il CV e usa un’unica fonte per le esperienze.

````jsx
import { experiences } from '../data/profile'
import { Action, Index } from './ui/Actions'
import Reveal from './Reveal'
export default function Stats() {
  return (
    <section aria-labelledby="stats-title" className="on-dark studio-section stats-section">
      <div className="site-container">
        <Index number="04" name="Experience" detail="Selected roles" />
        <div className="split-heading">
          <h2 id="stats-title" className="type-display">
            Experience
            <span className="hero-period" aria-hidden>
              .
            </span>
          </h2>
          <Action to="/bio/">Full CV</Action>
        </div>
        <dl className="stats-grid">
          {[
            ['50+', 'Editorial and brand projects'],
            ['12+', 'Publishers and academic institutions'],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="type-meta">{label}</dt>
              <dd className="type-stat">{value}</dd>
            </div>
          ))}
        </dl>
        {experiences.slice(0, 3).map((e) => (
          <Reveal as="article" className="folio-career-row" key={e.company}>
            <p className="type-meta">{e.date}</p>
            <h3 className="type-project">{e.company}</h3>
            <p>{e.title}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

````

## src/components/StudioAbout.jsx

Collega la presentazione al profilo e gestisce l’assenza del ritratto.

````jsx
import { Action, Index } from './ui/Actions'
import Reveal from './Reveal'
import Media from './ui/Media'
import Guides from './Guides'
export default function StudioAbout() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="site-container studio-section folio-about"
    >
      <Index number="01" name="About" detail="Alberto Scalia" />
      <div className="studio-about-grid">
        <div>
          <Reveal as="h2" id="about-intro-title" className="type-display">
            I start with the <span className="studio-marked">reader.</span>
          </Reveal>
          <p className="reading-copy">
            Working with publishers taught me how much a margin, a line break or a caption can change
            what someone sees first. I bring the same attention to a product box or a checkout screen.
          </p>
          <Action to="/bio/">Experience &amp; CV</Action>
        </div>
        <div className="studio-portrait-frame">
          <Media
            file="profile.webp"
            alt="Portrait of Alberto Scalia"
            sizes="(max-width: 767px) 90vw, 32vw"
            fallback={
              <>
                <Guides />
                <span className="studio-portrait-fallback" aria-hidden>
                  AS<span>.</span>
                </span>
              </>
            }
          />
        </div>
      </div>
    </section>
  )
}

````

## src/components/Tape.jsx

Riutilizza la fascia tipografica in forma statica e decorativa.

````jsx
import { disciplines } from '../data/projects'
export default function Tape() {
  return (
    <div className="tape-section type-meta" aria-hidden>
      {[1, 2].map((n) => (
        <div key={n} className="tape-track">
          {[...disciplines, ...disciplines].map((d, i) => (
            <span key={i}>{d.label}</span>
          ))}
        </div>
      ))}
    </div>
  )
}

````

## src/components/Work.jsx

Gestisce selezione, archivio, filtro conservato, case study, galleria e correlati.

````jsx
import { useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import config, { ARCHIVE } from '../utils/site'
import { disciplines, projects, featured, categoryOf, projectURL, numberOf } from '../data/projects'
import { filterOf } from '../utils/routes'
import { useReady } from '../hooks/useReady'
import { Action, Index } from './ui/Actions'
import Media from './ui/Media'
import IndexArt from './ui/IndexArt'
import Modal from './ui/Modal'
import Reveal from './Reveal'
export { findProject } from '../data/projects'
const number = (n) => String(n).padStart(2, '0')
function ProjectCard({ project: p, archive = false, eager = false, filter = '' }) {
  const Title = archive ? 'h2' : 'h3'
  return (
    <Reveal as="article" className="studio-project-card">
      <Link
        to={projectURL(p)}
        id={'card-' + p.slug}
        className="studio-project-link"
        state={{ filter }}
        data-cursor="View"
      >
        <div className="project-cover">
          <Media
            file={p.image}
            alt=""
            eager={eager}
            className="project-image"
            sizes="(max-width: 767px) 94vw, (min-width: 1600px) 750px, 46vw"
            fallback={<IndexArt project={p} />}
          />
          {config.media[p.image] && (
            <span className="folio-cover-number type-meta" aria-hidden>
              /{numberOf(p)}
            </span>
          )}
        </div>
        <div className="studio-project-caption">
          <div>
            <p className="type-meta">{categoryOf(p)}</p>
            <Title className="type-project">{p.title}</Title>
          </div>
          <ArrowUpRight size={26} aria-hidden />
        </div>
      </Link>
    </Reveal>
  )
}
function ProjectGallery({ project: p }) {
  const files = p.details.filter((file) => config.media[file])
  const [active, setActive] = useState(null)
  const ready = useReady()
  if (!files.length)
    return (
      <section className="case-section">
        <h2 id="project-gallery" className="type-meta">
          Portfolio
        </h2>
        <Action href={ARCHIVE} target="_blank" rel="noopener noreferrer">
          Explore the portfolio on Behance
        </Action>
      </section>
    )
  const step = (dir) => setActive((i) => (i + dir + files.length) % files.length)
  const alt = (i) =>
    config.media[files[i]].alt || p.title + ', ' + p.badges.at(-1) + ' detail ' + (i + 1)
  return (
    <section aria-labelledby="project-gallery" className="case-gallery">
      <h2 className="type-section" id="project-gallery">
        Project details
      </h2>
      <div className="gallery-grid">
        {files.map((file, i) => {
          const wide = i === 0 || (files.length % 2 === 0 && i === files.length - 1)
          return (
            <figure className={wide ? 'wide' : ''} key={file}>
              <a
                href={config.media[file].src}
                aria-haspopup={ready ? 'dialog' : undefined}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault()
                    e.currentTarget.focus({ preventScroll: true })
                    setActive(i)
                  }
                }}
              >
                <Media
                  file={file}
                  alt={alt(i)}
                  sizes={wide ? '96vw' : '(max-width: 767px) 96vw, 46vw'}
                  fallback={<span>Image unavailable</span>}
                />
                <span className="type-meta">
                  Enlarge detail {number(i + 1)}{' '}
                  <ArrowUpRight aria-hidden size={16} className="inline-block" />
                </span>
              </a>
            </figure>
          )
        })}
      </div>
      <Modal
        open={active !== null}
        id="gallery-dialog"
        title={p.title}
        onClose={() => setActive(null)}
        onNavigate={step}
      >
        {active !== null && (
          <>
            <img src={config.media[files[active]].src} alt={alt(active)} className="lightbox-image" />
            <div className="gallery-controls">
              {files.length > 1 && (
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Previous image"
                  onClick={() => step(-1)}
                >
                  <ArrowLeft aria-hidden />
                </button>
              )}
              <p role="status">
                {active + 1} / {files.length}
              </p>
              {files.length > 1 && (
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Next image"
                  onClick={() => step(1)}
                >
                  <ArrowRight aria-hidden />
                </button>
              )}
            </div>
            <a
              href={config.media[files[active]].src}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Original file (opens in a new tab)
            </a>
          </>
        )}
      </Modal>
    </section>
  )
}
export function ProjectDetail({ project: p }) {
  const { state } = useLocation()
  const filter = disciplines.find((d) => d.id === state?.filter)
  const related = [...projects.slice(p.id), ...projects.slice(0, p.id - 1)]
    .sort((a, b) => Number(b.group === p.group) - Number(a.group === p.group))
    .slice(0, 2)
  const from = filter ? '?discipline=' + filter.id : ''
  const original = config.media[p.image]
  return (
    <article className="site-container page-shell studio-case">
      <Action icon={ArrowLeft} to={'/projects/' + from} className="studio-back">
        {filter ? filter.title + ' projects' : 'All projects'}
      </Action>
      <Index number={numberOf(p) + ' / ' + projects.length} name="Case study" detail={categoryOf(p)} />
      <h1 className="studio-page-title studio-case-title">
        {p.title}
        <span aria-hidden className="hero-period">
          .
        </span>
      </h1>
      <p className="case-intro">{p.subtitle}</p>
      {original && (
        <figure className="studio-case-cover">
          <Media
            file={p.image}
            alt={p.title + ', ' + p.badges.join(' and ')}
            eager
            fallback={<IndexArt project={p} />}
          />
        </figure>
      )}
      <div className="case-section">
        <h2 className="type-meta">My role</h2>
        <div>
          <p className="type-project">{p.badges.join(' / ')}</p>
          {p.credit && <p className="mt-3">{p.credit}</p>}
        </div>
      </div>
      {[
        ['The challenge', p.constraint],
        ['Design decisions', p.process],
        ['Outcome', p.outcome],
      ].map(([label, copy]) => (
        <Reveal as="section" className="case-section" key={label}>
          <h2 className="type-meta">{label}</h2>
          <p>{copy}</p>
        </Reveal>
      ))}
      <ProjectGallery project={p} />
      <section className="studio-related">
        <div className="split-heading">
          <h2 className="type-section">More projects</h2>
          <Action to="/contact/?intent=project" primary>
            Discuss a project
          </Action>
        </div>
        <div className="studio-project-grid">
          {related.map((next) => (
            <ProjectCard key={next.slug} project={next} />
          ))}
        </div>
      </section>
    </article>
  )
}
export default function Work({ archive = false }) {
  const [query, setQuery] = useSearchParams()
  const ready = useReady()
  const current = archive && ready ? filterOf(query) : ''
  const visible = archive ? projects.filter((p) => !current || p.group === current) : featured
  const Title = archive ? 'h1' : 'h2'
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      tabIndex={-1}
      className={'site-container ' + (archive ? 'page-shell' : 'studio-section studio-selected')}
    >
      <Index
        number={archive ? projects.length + ' works' : '02'}
        name={archive ? 'Archive' : 'Projects'}
        detail={archive ? 'All disciplines' : 'Selection'}
      />
      <div className="split-heading">
        <Title id="work-title" className={archive ? 'studio-page-title' : 'type-display'}>
          {archive ? 'Projects' : 'Selected work'}
          <span aria-hidden className="hero-period">
            .
          </span>
        </Title>
        <p className="reading-copy">
          {archive
            ? 'Browse by discipline or open a project to see the brief, the design decisions and the outcome.'
            : 'Four projects across digital products, publishing, cultural identity and packaging.'}
        </p>
      </div>
      {archive && (
        <>
          <div className="work-filters" role="group" aria-label="Filter projects by discipline">
            {[{ id: '', title: 'All' }, ...disciplines].map((d) => (
              <button
                type="button"
                className="work-filter"
                disabled={!ready}
                key={d.id}
                aria-pressed={current === d.id}
                onClick={() =>
                  setQuery(d.id ? { discipline: d.id } : {}, { replace: true, preventScrollReset: true })
                }
              >
                {d.title}{' '}
                <span aria-hidden>
                  {number(projects.filter((p) => !d.id || d.id === p.group).length)}
                </span>
              </button>
            ))}
          </div>
          <p role="status" className="type-meta work-result">
            Showing {visible.length} of {projects.length} projects
          </p>
        </>
      )}
      <div
        className={'studio-project-grid ' + (archive ? 'studio-archive-grid' : 'studio-feature-grid')}
      >
        {visible.map((p, i) => (
          <ProjectCard
            archive={archive}
            key={p.slug}
            filter={current}
            project={p}
            eager={archive && i === 0}
          />
        ))}
      </div>
      <div className="studio-work-end">
        {archive ? (
          <Action href={ARCHIVE} target="_blank" rel="noopener noreferrer">
            Full archive on Behance
          </Action>
        ) : (
          <Action to="/projects/" primary>
            All projects / {projects.length}
          </Action>
        )}
      </div>
    </section>
  )
}

````

## src/components/ui/Actions.jsx

Uniforma CTA, indici numerati e intestazioni con una sola struttura accessibile.

````jsx
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import RollText from '../RollText'
import Magnetic from '../Magnetic'
import { cn } from '../../utils/cn'
export function Action({
  to,
  children,
  primary = false,
  icon: Icon = ArrowUpRight,
  className = '',
  ...props
}) {
  const Element = to ? Link : props.href ? 'a' : 'button'
  return (
    <Element
      {...(to ? { to } : {})}
      className={cn('site-action', primary ? 'primary-action' : 'studio-link', className)}
      {...props}
    >
      <RollText>{children}</RollText>
      {props.target === '_blank' && <span className="sr-only"> (opens in a new tab)</span>}
      <Magnetic>
        <span className="action-icon">
          <Icon size={20} weight="bold" aria-hidden />
        </span>
      </Magnetic>
    </Element>
  )
}
export function Index({ number, name, detail }) {
  return (
    <div className="studio-index type-meta">
      <span>{number}</span>
      <span>{name}</span>
      <span>{detail}</span>
    </div>
  )
}
export function Heading({ label, children, title }) {
  return (
    <header className="page-header">
      <div>
        <p className="type-meta section-index">{label}</p>
        <h1 className="studio-page-title">
          {title}
          <span aria-hidden className="hero-period">
            .
          </span>
        </h1>
      </div>
      <div className="reading-copy">{children}</div>
    </header>
  )
}

````

## src/components/ui/IndexArt.jsx

Distingue le dieci voci del catalogo con composizioni astratte in assenza delle copertine.

````jsx
import { numberOf } from '../../data/projects'
// Geometric navigation marks. These are never used as project evidence.
const range = (n) => Array.from({ length: n }, (_, i) => i)
function pattern(id) {
  switch (id) {
    case 1:
      return range(12).map((i) => (
        <ellipse key={i} cx="240" cy="121" rx="45" ry="104" transform={`rotate(${30 * i} 240 180)`} />
      ))
    case 2:
      return range(10).map((i) => <path key={i} d={`M${i * 27 - 140} 390 260 ${i * 21 - 44} 645 390`} />)
    case 3:
      return range(6).map((i) => (
        <path key={i} strokeWidth="19" d={`M${i * 87 - 63} 62 l120 118 -120 118`} />
      ))
    case 4:
      return range(9).map((i) => (
        <rect key={i} x="110" y="46" height="268" width="260" transform={`rotate(${10 * i} 240 180)`} />
      ))
    case 5:
      return range(14).map((i) => (
        <path key={i} d={`M-10 ${40 + i * 21} C150 400 320 -40 490 ${40 + i * 21}`} />
      ))
    case 6:
      return range(11).map((i) => <path key={i} d={`M${60 + i * 32} 300 v-240 l42 34 v240z`} />)
    case 7:
      return range(16).map((i) => (
        <circle key={i} cx={110 + i * 16} cy={180 + Math.sin(i * 0.42) * 60} r="92" />
      ))
    case 8:
      return range(8).map((i) => (
        <rect
          key={i}
          x={-70 + i * 21}
          y={-45 + i * 21}
          width={620 - 42 * i}
          height={450 - 42 * i}
          rx="200"
          strokeWidth="8"
          transform="rotate(-32 240 180)"
        />
      ))
    case 9:
      return range(4).map((i) => (
        <path key={i} strokeWidth="28" d="M240 -15V153L380 13" transform={`rotate(${i * 90} 240 180)`} />
      ))
    default:
      return range(18).map((i) => (
        <circle
          key={i}
          cx={240 + Math.sin(i / 4) * 75}
          cy={180 + Math.cos(i / 4) * 58}
          r={120 - i * 4}
        />
      ))
  }
}
export default function IndexArt({ project }) {
  return (
    <div aria-hidden className={'index-art tone-' + (project.id % 3)}>
      <svg viewBox="0 0 480 360" fill="none" stroke="currentColor" strokeWidth="3" focusable="false">
        {pattern(project.id)}
      </svg>
      <span className="folio-cover-number type-meta">Index / {numberOf(project)}</span>
    </div>
  )
}

````

## src/components/ui/Media.jsx

Sceglie sorgente e dimensioni, gestisce caricamento e alternativa in caso di errore.

````jsx
import { useState, useCallback } from 'react'
import config from '../../utils/site'
export default function Media({
  file,
  alt,
  sizes = '100vw',
  eager = false,
  fallback = null,
  className = '',
}) {
  const [broken, setBroken] = useState('')
  const source = config.media[file]
  const check = useCallback(
    (node) => {
      if (node?.complete && !node.naturalWidth) setBroken(file)
    },
    [file],
  )
  if (!source || broken === file) return fallback
  return (
    <picture className={className}>
      {source.avif && <source type="image/avif" srcSet={source.avif} sizes={sizes} />}
      <img
        ref={check}
        src={source.src}
        srcSet={source.webp}
        sizes={sizes}
        width={source.width}
        height={source.height}
        alt={alt === '' ? '' : source.alt || alt}
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        onError={() => setBroken(file)}
      />
    </picture>
  )
}

````

## src/components/ui/Modal.jsx

Condivide dialog nativo, ciclo del focus, chiusura e tastiera tra menu e galleria.

````jsx
import { useEffect, useRef } from 'react'
import { X } from '@phosphor-icons/react'
export default function Modal({ id, title, open, onClose, children, onNavigate }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!open) return
    const opener = document.activeElement
    node.showModal()
    node.querySelector('button').focus()
    return () => {
      node.close()
      if (
        opener?.isConnected &&
        (document.activeElement === document.body || document.activeElement === opener)
      )
        opener.focus({ preventScroll: true })
    }
  }, [open])
  function keys(event) {
    if (event.key === 'Tab') {
      const els = Array.from(ref.current.querySelectorAll('a[href],button:not(:disabled)')).filter(
        (el) => el.getClientRects().length,
      )
      const first = els[0],
        last = els.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    } else if (event.key === 'ArrowRight') onNavigate?.(1)
    else if (event.key === 'ArrowLeft') onNavigate?.(-1)
  }
  return (
    <dialog
      id={id}
      ref={ref}
      aria-labelledby={id + '-title'}
      onKeyDown={keys}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-head">
          <h2 className="type-meta" id={id + '-title'}>
            {title}
          </h2>
          <button className="icon-button" type="button" aria-label="Close" onClick={onClose}>
            <X aria-hidden size={24} />
          </button>
        </div>
        {open && children}
      </div>
    </dialog>
  )
}

````

## src/data/alt.json

Descrive le immagini dei progetti.

````json
{
  "cover-project1.webp": "Isola Bio logo over a field of wheat.",
  "cover-project2.webp": "Glacier travel app screens under a teal title treatment.",
  "cover-project3.webp": "White Forward masthead on a textured orange field.",
  "cover-project4.webp": "White lay0ut magazine wordmark on a blue photographic background.",
  "cover-project5.webp": "Bilingual title of Le chitarre del Pedrollo over the wood grain of a guitar.",
  "cover-project6.webp": "Flacowski wordmark over a diagonal grid of book covers.",
  "cover-project7.webp": "Cassandra lettering superimposed on a dark installation photograph.",
  "cover-project8.webp": "Teal S\u00f3crates festival identity with a football motif on yellow.",
  "cover-project9.webp": "Life Electronics lettering over red and white catalogue spreads.",
  "cover-project10.webp": "Exhibition title in white over a dark halftone portrait.",
  "detail1.webp": "Isola Bio discovery board with survey charts and a competitor comparison.",
  "detail2.webp": "Navigation hierarchy and wireframe sequences for the online shop.",
  "detail3.webp": "Design system reference with type samples, colour scales and reusable components.",
  "detail4.webp": "Annotated shopping flow and summary of the moderated usability tests.",
  "detail5.webp": "Desktop and mobile views of the shop against a wheat field.",
  "detail6.webp": "Glacier user research charts and two persona boards.",
  "detail7.webp": "App navigation diagrams alongside initial sketches and wireframes.",
  "detail8.webp": "Green colour scales, icons and interface components for Glacier.",
  "detail9.webp": "Angled grid of phones showing the expedition feed and destination pages.",
  "detail10.webp": "Eight Forward covers in two rows, each with a distinct colour and vertical title.",
  "detail11.webp": "Forward spread combining a headline about the future with green and red charts.",
  "detail12.webp": "Two-page feature on pharmaceutical spending with a red headline and line chart.",
  "detail13.webp": "Facing articles with orange and blue headlines and highlighted quotations.",
  "detail14.webp": "Close-up of the print grid and a yellow-to-red timeline.",
  "detail15.webp": "Three lay0ut magazine covers arranged on a blue background.",
  "detail16.webp": "Photographic cover alongside a spread pairing a single column of text with an illustration.",
  "detail17.webp": "Cover and interior spread with oversized black type and a multicolour image.",
  "detail18.webp": "Pale blue cover and an interior layout with a cyan image and bold headline.",
  "detail19.webp": "Wood-grain guitar book cover and open spread with instrument photographs and captions.",
  "detail20.webp": "Sample interior pages and a grid of Flacowski covers on purple wood.",
  "detail21.webp": "Cassandra identity and folded poster design over a dark installation view.",
  "detail22.webp": "Two views of the folded programme showing text panels and the photographic front.",
  "detail23.webp": "S\u00f3crates logo beside the yellow and teal football festival poster.",
  "detail24.webp": "Festival programme with a green portrait, event schedule and football illustration.",
  "detail25.webp": "Life Electronics printed brochures and red-framed technical sheets.",
  "detail26.webp": "Stacked Life product packaging and a technical device box.",
  "detail27.webp": "Black, white and red exhibition wordmark with monochrome variations.",
  "detail28.webp": "Dark exhibition poster with a halftone portrait in a red street frame.",
  "detail29.webp": "Exhibition banners, signboards and printed stationery shown in elevation."
}

````

## src/data/clients.js

Conserva i dodici nomi e i numeri dei loghi originali.

````js
export const clients = [
  { name: 'Apogeo Editore', id: 1 },
  { name: 'LetteraVentidue', id: 2 },
  { name: 'Ricca Editore', id: 3 },
  { name: 'Il Pensiero Scientifico', id: 4 },
  { name: 'Flaco Edizioni', id: 5 },
  { name: 'Editori Riuniti', id: 6 },
  { name: 'Scuola del Libro', id: 7 },
  { name: 'Conservatorio Vicenza', id: 8 },
  { name: 'Life Electronics', id: 9 },
  { name: 'Compagnia Aliberti', id: 10 },
  { name: 'lay0ut magazine', id: 12 },
  { name: 'Gyada Cosmetics S.r.l.', id: 13 },
]

````

## src/data/privacy.json

Riceve i paragrafi approvati dell’informativa senza HTML arbitrario.

````json
{
  "reviewed": false,
  "paragraphs": []
}

````

## src/data/profile.jsx

Condivide esperienze, competenze, link e formazione nei diversi contesti.

````jsx
const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
)

export const skillCategories = [
  {
    title: 'UI & Digital Design',
    groups: [
      {
        label: 'Expertise',
        items: [
          'UI Design',
          'Design Systems',
          'Information Architecture',
          'User Flows',
          'Wireframing',
          'High-Fidelity Prototyping',
          'Usability Testing',
          'Responsive Web Design',
          'HTML/CSS',
        ],
      },
    ],
  },
  {
    title: 'Visual, Brand & Editorial Design',
    groups: [
      {
        label: 'Expertise',
        items: [
          'Visual Identity',
          'Brand Strategy',
          'Packaging Design',
          'Art Direction',
          'Editorial Design',
          'Book Design',
          'Layout Design',
          'Typography',
          'Grid Systems',
          'Pre-Press',
          'Print Production',
        ],
      },
    ],
  },
  {
    title: 'Design & Enterprise Tools',
    groups: [
      {
        label: 'Tools',
        items: [
          'Figma',
          'Adobe InDesign',
          'Illustrator',
          'Photoshop',
          'Affinity Suite',
          'Miro',
          'Uizard',
          'SAP Business One',
          'EKR KIT',
        ],
      },
    ],
  },
  {
    title: 'AI & Automation',
    groups: [
      {
        label: 'Workflows',
        items: ['AI-Assisted Design Workflows', 'Prompt Engineering', 'AI Agents', 'n8n'],
      },
      { label: 'Platforms', items: ['Lovable', 'Claude', 'ChatGPT', 'Gemini', 'Perplexity'] },
    ],
  },
  {
    title: 'Languages',
    groups: [
      { label: 'Italian', items: ['Native'] },
      {
        label: 'English',
        items: ['C2 – EF SET English Certificate (73/100)'],
      },
    ],
  },
]

export const experiences = [
  {
    date: 'Jun. 2026 – Present',
    title: 'Visual & Brand Designer (Freelance)',
    company: 'Gyada Cosmetics S.r.l.',
    sub: <A href="https://gyadacosmetics.com/">Gyada Cosmetics S.r.l.</A>,
    place: 'Catania, Italy',
    points: [
      [
        'Action',
        'Design packaging and visual communication across multiple cosmetic product lines, from structural layouts and mockups to print-ready artwork.',
      ],
      [
        'Result',
        'Define brand consistency guidelines for new product launches and streamline pre-press production workflows.',
      ],
    ],
  },
  {
    date: 'Feb. 2025 – Present',
    title: 'Visual & Editorial Designer (Freelance)',
    company: 'Forward magazine',
    sub: (
      <A href="https://forward.recentiprogressi.it/it/">
        Forward magazine (Il Pensiero Scientifico Editore)
      </A>
    ),
    place: 'Rome, Italy',
    points: [
      [
        'Action',
        'Lead editorial layout systems and cross-media visual identity for print and digital editions, aligning visual direction with editorial strategy.',
      ],
      [
        'Result',
        'Rebuild production workflows to shorten approval cycles and keep a consistent visual system across all issues.',
      ],
    ],
  },
  {
    date: 'May 2022 – May 2026',
    title: 'Visual & Editorial Designer (Freelance)',
    company: 'lay0ut magazine',
    sub: <A href="https://www.layoutmagazine.it/">lay0ut magazine</A>,
    place: 'Milan, Italy',
    points: [
      [
        'Action',
        'Designed editorial layouts, modular grid systems, and typographic hierarchies for print and digital publications.',
      ],
      [
        'Result',
        'Kept visual consistency and readability across issues and met every publishing deadline.',
      ],
    ],
  },
  {
    date: 'Jun. 2025 – Jan. 2026',
    title: 'Visual & Brand Designer',
    sub: <A href="https://www.life-electronics.com/it">Life Electronics S.p.A.</A>,
    place: 'Riposto (CT), Italy',
    points: [
      ['Action', 'Designed retail packaging and website/digital updates for electronic product lines.'],
      [
        'Result',
        'Synchronized technical product data through EKR KIT and SAP Business One, reducing manual data entry and speeding up time-to-market.',
      ],
    ],
  },
  {
    date: 'Jul. 2021 – Jan. 2026',
    title: 'Visual & Book Designer (Freelance)',
    sub: (
      <>
        Independent clients: Flaco Edizioni Group,{' '}
        <A href="https://editoririuniti.it">Editori Riuniti</A>,{' '}
        <A href="https://riccaeditore.it">Ricca Editore</A>, and other publishers
      </>
    ),
    place: 'Italy',
    points: [
      [
        'Action',
        'Developed visual identity, editorial systems, and typesetting for 12+ independent publishers and academic institutions.',
      ],
      ['Result', 'Delivered 50+ editorial and brand projects, all print-ready on schedule.'],
    ],
  },
  {
    date: 'Nov. 2021 – Jan. 2023',
    title: 'Graphic Design Intern',
    sub: <A href="https://letteraventidue.com/it/">LetteraVentidue Edizioni</A>,
    place: 'Syracuse, Italy',
    points: [
      [
        'Action',
        'Worked on book architecture, grid systems, and layout for international architecture monographs, including works by Umberto Riva and Giorgio Grassi.',
      ],
      ['Result', 'Supported production from first layout draft to final print-ready files.'],
    ],
  },
]

export const education = [
  {
    date: 'Oct. 2025 – Apr. 2026',
    title: 'Master in Growth Marketing & AI Agents',
    sub: (
      <>
        <A href="https://www.start2impact.it">start2impact</A> /{' '}
        <A href="https://www.unimarconi.it/growth-marketing-e-agenti-ai">Unimarconi</A>
      </>
    ),
    place: 'Rome, Italy',
    points: [
      [
        'Competencies',
        'UX/UI Discovery, Wireframing, User Testing, SEO Audit, Funnel Marketing, Meta/Google Ads, GA4, SQL, Looker Studio, AI Agent Design.',
      ],
    ],
  },
  {
    date: 'Sep. – Oct. 2024',
    title: 'UX Design Course',
    sub: <A href="https://corsoux.it">CorsoUx.it</A>,
    points: [['Competencies', 'Information Architecture, Wireframing, Interactive Prototyping.']],
  },
  {
    date: 'Feb. – Sep. 2023',
    title: 'Master Full Stack Web Developer',
    sub: <A href="https://boolean.careers">Boolean</A>,
    place: 'Milan, Italy',
    points: [['Competencies', 'HTML/CSS, JavaScript, Responsive Web Design, CMS Integration.']],
  },
  {
    date: 'Mar. – Jul. 2021',
    title: 'Master in Editorial Publishing (Il lavoro editoriale)',
    sub: <A href="https://www.scuoladellibro.it">Scuola del Libro</A>,
    place: 'Rome, Italy',
    points: [
      [
        'Competencies',
        'Editorial Project Management, Editing, Proofreading, Publishing Supply Chain, Rights & Copyright.',
      ],
    ],
  },
  {
    date: 'Sep. 2017 – Sep. 2020',
    title: 'Bachelor’s Degree in Visual Communication Design',
    sub: (
      <>
        <A href="https://www.abacatania.it">Academy of Fine Arts of Catania</A> | 110/110 cum laude
      </>
    ),
    place: 'Catania, Italy',
    points: [
      [
        'Competencies',
        'Editorial Design, Typography, Brand Identity, Web Design, Print Production, Design Theory.',
      ],
    ],
  },
]

````

## src/data/projects.js

Isola testi, vincoli, decisioni, esiti, crediti e associazioni degli asset per ogni progetto.

````js
export const disciplines = [
  {
    id: 'ui',
    title: 'UX/UI Design',
    label: 'Digital interfaces',
    copy: 'I map the steps from a first visit to a completed task, then test them in a prototype.',
  },
  {
    id: 'editorial',
    title: 'Editorial Design',
    label: 'Editorial design',
    copy: 'I build page grids and type systems around the way a reader moves between text, images and data.',
  },
  {
    id: 'brand',
    title: 'Brand Identity',
    label: 'Brand & packaging',
    copy: 'I carry a visual identity across a product range, from a small label to a retail display.',
  },
]
function project(id, slug, title, group, badges, range, subtitle, constraint, process, outcome, credit) {
  const [first, last] = range
  return {
    id,
    slug,
    title,
    group,
    badges,
    subtitle,
    constraint,
    process,
    outcome,
    credit,
    image: `cover-project${id}.webp`,
    details: Array.from({ length: last - first + 1 }, (_, i) => `detail${first + i}.webp`),
  }
}
export const projects = [
  project(
    1,
    'isola-bio',
    'Isola Bio',
    'ui',
    ['UX/UI Design', 'Web Design'],
    [1, 5],
    'A responsive shop for Isola Bio, from the first product story to the shopping flow.',
    'The brand needed room for illustration and storytelling without losing sight of the products on a small screen.',
    'I used a survey and five competitor reviews to build three personas and journey maps. I mapped the shop, drew more than ten wireframes and built a component system for the desktop and mobile prototypes.',
    'Across five moderated sessions, the recorded task completion rate was 100% and the System Usability Scale score was 87.2 out of 100. These results describe the prototype test.',
  ),
  project(
    2,
    'glacier',
    'Glacier',
    'ui',
    ['UX/UI Design', 'App Design'],
    [6, 9],
    'A mobile travel app for people planning expeditions in extreme cold.',
    'A traveller needs to compare trips quickly, even when each destination has a rich story of its own.',
    'Over eight weeks I moved from research and sketches to user flows, wireframes and a Figma prototype. I separated sign-in from discovery and used a consistent card for each destination.',
    'The prototype connects onboarding to a feed of expeditions, from ice fishing to the northern lights in Iceland.',
  ),
  project(
    3,
    'forward-magazine',
    'Forward magazine',
    'editorial',
    ['Editorial Design', 'Layout'],
    [10, 14],
    'Covers and page layouts for a magazine about healthcare and medical culture.',
    'An interview, a chart and a long essay can share a spread. Readers need to tell at a glance which elements belong together.',
    'I built a grid for the interior pages, using type size and spacing to distinguish the main story from data and supporting information.',
    'The covers and spreads give successive issues a common structure while allowing each feature to set its own pace.',
    'Il Pensiero Scientifico Editore · 2025–2026',
  ),
  project(
    4,
    'lay0ut-magazine',
    'lay0ut magazine',
    'editorial',
    ['Editorial Design', 'Layout'],
    [15, 18],
    'An independent cultural magazine that can be read in more than one order.',
    'Loose sections, like those of a newspaper, allow readers to pick up any part first. Each needs to make sense on its own.',
    'Giorgia Di Carlo and I paired experimental cover typography with recurring layouts inside. We treated each section as a separate point of entry.',
    'The covers distinguish one issue from the next. The page system connects the sections even when readers rearrange them.',
    'With Giorgia Di Carlo · 2022–2025',
  ),
  project(
    5,
    'le-chitarre-del-pedrollo',
    'Le chitarre del Pedrollo',
    'editorial',
    ['Editorial Design', 'Book Design'],
    [19, 19],
    'A bilingual book about the historic guitars of the Arrigo Pedrollo Conservatoire in Vicenza.',
    'Full-bleed instrument photographs share the book with detailed captions and parallel texts in Italian and English.',
    'Giorgia Di Carlo and I designed the cover and interior spreads around the scale of the photographs. We gave each language and the captions a consistent place on the page.',
    'The finished volume pairs a photographic record of the collection with a bilingual reading structure.',
    'With Giorgia Di Carlo · Edited by Stefano Grondona and Dimitri Milleri · 2024–2025',
  ),
  project(
    6,
    'flacowski',
    'Flacowski',
    'editorial',
    ['Editorial Design', 'Book Design'],
    [20, 20],
    'A family of interior layouts for the Flacowski catalogue.',
    'The subject and format change from book to book. The publisher needs a repeatable way to set each manuscript.',
    'I developed a typographic system for the interiors, adapting the hierarchy and page composition to the format of each title.',
    'The resulting layouts share a consistent approach to reading across the catalogue.',
    'Flaco Edizioni Group · 2023–2025',
  ),
  project(
    7,
    'cassandra',
    'Cassandra',
    'brand',
    ['Graphic Design', 'Poster Art'],
    [21, 22],
    'A folding poster for an installation by the artist duo Mozzarella Light.',
    'The printed piece had to document the exhibition and work as an object visitors could take home.',
    'I paired a richly textured photograph of the installation with experimental lettering, arranging the title and supporting text around the fold.',
    'The poster brings the exhibition image and its documentation together in one piece of print.',
    'Spazio Volta, Bergamo · 2023',
  ),
  project(
    8,
    'socrates-sport-storie-societa',
    'Sócrates. Sport, Storie, Società',
    'brand',
    ['Social Media', 'Branding'],
    [23, 24],
    'A recurring identity for a festival of sport, literature and culture in Rome.',
    'The festival needed to be recognisable from one edition to the next, on a street poster and in a programme held in the hand.',
    'Giorgia Di Carlo and I designed the identity across scales, adapting its visual hierarchy to event announcements, programmes and promotional pieces.',
    'The identity carried across multiple editions in posters, printed guides and festival communications.',
    'With Giorgia Di Carlo · Scuola del Libro and Liberi Nantes · 2021–2023',
  ),
  project(
    9,
    'life-electronics',
    'Life Electronics',
    'brand',
    ['Graphic Design', 'Branding', 'Packaging'],
    [25, 26],
    'Packaging and technical publications for an electronics company in Catania.',
    'Installers need to find specifications and symbols quickly. The same information has to fit a compact box and a multi-fold catalogue.',
    'I organised the technical data into tables and icon groups, using red and white to connect the product identity across print and screen.',
    'The system spans LED lighting and gas detector boxes, printed brochures and digital product sheets.',
  ),
  project(
    10,
    'evaporato-in-una-nuvola-rossa',
    'Evaporato in una nuvola rossa',
    'brand',
    ['Graphic Design', 'Branding'],
    [27, 29],
    'An academic exhibition identity built around music and portraiture.',
    'The central image had to hold its presence at street scale and on small event cards.',
    'I paired a halftone portrait with geometric lettering. Lighter type, red accents and dark backgrounds separate the event details from the main title.',
    'The identity was applied to outdoor posters, roll-up banners, envelopes and a series of coloured event cards.',
    'Academic project',
  ),
]
export const featured = [2, 3, 8, 9].map((n) => projects[n - 1])
export const findProject = (slug) => projects.find((p) => p.slug === slug)
export const projectURL = (p) => '/projects/' + p.slug + '/'
export const categoryOf = (p) => disciplines.find((d) => d.id === p.group).title
export const numberOf = (p) => String(p.id).padStart(2, '0')

````

## src/entry-server.jsx

Genera la stessa struttura React in fase di build tramite StaticRouter.

````jsx
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import config from './utils/site'
import { pages, missing } from './utils/routes'
import { headData, absolute } from './utils/seo'
export { pages, missing, absolute, config }
export function render(page) {
  const tree = (
    <StaticRouter basename={config.base} location={config.base + page.path.slice(1)}>
      <App />
    </StaticRouter>
  )
  return { html: renderToString(tree), head: headData(page) }
}

````

## src/generated.json

Fotografa la configurazione di anteprima e i media disponibili. Rigenerato dalla preparazione.

````json
{
  "base": "/portfolio/",
  "origin": "https://albertoscalia.github.io",
  "indexable": true,
  "email": "albscalia@gmail.com",
  "cv": "Alberto-Scalia-CV.pdf",
  "social": [
    {
      "name": "LinkedIn",
      "href": "https://www.linkedin.com/in/alberto-scalia/"
    },
    {
      "name": "Behance",
      "href": "https://www.behance.net/albescalia"
    },
    {
      "name": "GitHub",
      "href": "https://github.com/AlbertoScalia"
    }
  ],
  "emailjs": null,
  "year": 2026,
  "media": {
    "cover-project1.webp": {
      "src": "/portfolio/assets/images/cover-project1.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/cover-project1-400.webp 400w, /portfolio/generated/cover-project1-800.webp 800w, /portfolio/generated/cover-project1-1280.webp 1280w, /portfolio/generated/cover-project1-1920.webp 1920w, /portfolio/generated/cover-project1-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project1-400.avif 400w, /portfolio/generated/cover-project1-800.avif 800w, /portfolio/generated/cover-project1-1280.avif 1280w, /portfolio/generated/cover-project1-1920.avif 1920w, /portfolio/generated/cover-project1-2048.avif 2048w",
      "alt": "Isola Bio logo over a field of wheat."
    },
    "cover-project2.webp": {
      "src": "/portfolio/assets/images/cover-project2.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/cover-project2-400.webp 400w, /portfolio/generated/cover-project2-800.webp 800w, /portfolio/generated/cover-project2-1280.webp 1280w, /portfolio/generated/cover-project2-1920.webp 1920w, /portfolio/generated/cover-project2-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project2-400.avif 400w, /portfolio/generated/cover-project2-800.avif 800w, /portfolio/generated/cover-project2-1280.avif 1280w, /portfolio/generated/cover-project2-1920.avif 1920w, /portfolio/generated/cover-project2-2048.avif 2048w",
      "alt": "Glacier travel app screens under a teal title treatment."
    },
    "cover-project3.webp": {
      "src": "/portfolio/assets/images/cover-project3.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/cover-project3-400.webp 400w, /portfolio/generated/cover-project3-800.webp 800w, /portfolio/generated/cover-project3-1280.webp 1280w, /portfolio/generated/cover-project3-1920.webp 1920w, /portfolio/generated/cover-project3-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project3-400.avif 400w, /portfolio/generated/cover-project3-800.avif 800w, /portfolio/generated/cover-project3-1280.avif 1280w, /portfolio/generated/cover-project3-1920.avif 1920w, /portfolio/generated/cover-project3-2048.avif 2048w",
      "alt": "White Forward masthead on a textured orange field."
    },
    "cover-project4.webp": {
      "src": "/portfolio/assets/images/cover-project4.webp",
      "width": 4000,
      "height": 2500,
      "webp": "/portfolio/generated/cover-project4-400.webp 400w, /portfolio/generated/cover-project4-800.webp 800w, /portfolio/generated/cover-project4-1280.webp 1280w, /portfolio/generated/cover-project4-1920.webp 1920w, /portfolio/generated/cover-project4-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project4-400.avif 400w, /portfolio/generated/cover-project4-800.avif 800w, /portfolio/generated/cover-project4-1280.avif 1280w, /portfolio/generated/cover-project4-1920.avif 1920w, /portfolio/generated/cover-project4-2048.avif 2048w",
      "alt": "White lay0ut magazine wordmark on a blue photographic background."
    },
    "cover-project5.webp": {
      "src": "/portfolio/assets/images/cover-project5.webp",
      "width": 4000,
      "height": 2500,
      "webp": "/portfolio/generated/cover-project5-400.webp 400w, /portfolio/generated/cover-project5-800.webp 800w, /portfolio/generated/cover-project5-1280.webp 1280w, /portfolio/generated/cover-project5-1920.webp 1920w, /portfolio/generated/cover-project5-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project5-400.avif 400w, /portfolio/generated/cover-project5-800.avif 800w, /portfolio/generated/cover-project5-1280.avif 1280w, /portfolio/generated/cover-project5-1920.avif 1920w, /portfolio/generated/cover-project5-2048.avif 2048w",
      "alt": "Bilingual title of Le chitarre del Pedrollo over the wood grain of a guitar."
    },
    "cover-project6.webp": {
      "src": "/portfolio/assets/images/cover-project6.webp",
      "width": 4000,
      "height": 2500,
      "webp": "/portfolio/generated/cover-project6-400.webp 400w, /portfolio/generated/cover-project6-800.webp 800w, /portfolio/generated/cover-project6-1280.webp 1280w, /portfolio/generated/cover-project6-1920.webp 1920w, /portfolio/generated/cover-project6-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project6-400.avif 400w, /portfolio/generated/cover-project6-800.avif 800w, /portfolio/generated/cover-project6-1280.avif 1280w, /portfolio/generated/cover-project6-1920.avif 1920w, /portfolio/generated/cover-project6-2048.avif 2048w",
      "alt": "Flacowski wordmark over a diagonal grid of book covers."
    },
    "cover-project7.webp": {
      "src": "/portfolio/assets/images/cover-project7.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/cover-project7-400.webp 400w, /portfolio/generated/cover-project7-800.webp 800w, /portfolio/generated/cover-project7-1280.webp 1280w, /portfolio/generated/cover-project7-1920.webp 1920w, /portfolio/generated/cover-project7-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project7-400.avif 400w, /portfolio/generated/cover-project7-800.avif 800w, /portfolio/generated/cover-project7-1280.avif 1280w, /portfolio/generated/cover-project7-1920.avif 1920w, /portfolio/generated/cover-project7-2048.avif 2048w",
      "alt": "Cassandra lettering superimposed on a dark installation photograph."
    },
    "cover-project8.webp": {
      "src": "/portfolio/assets/images/cover-project8.webp",
      "width": 4000,
      "height": 2500,
      "webp": "/portfolio/generated/cover-project8-400.webp 400w, /portfolio/generated/cover-project8-800.webp 800w, /portfolio/generated/cover-project8-1280.webp 1280w, /portfolio/generated/cover-project8-1920.webp 1920w, /portfolio/generated/cover-project8-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project8-400.avif 400w, /portfolio/generated/cover-project8-800.avif 800w, /portfolio/generated/cover-project8-1280.avif 1280w, /portfolio/generated/cover-project8-1920.avif 1920w, /portfolio/generated/cover-project8-2048.avif 2048w",
      "alt": "Teal Sócrates festival identity with a football motif on yellow."
    },
    "cover-project9.webp": {
      "src": "/portfolio/assets/images/cover-project9.webp",
      "width": 4000,
      "height": 2500,
      "webp": "/portfolio/generated/cover-project9-400.webp 400w, /portfolio/generated/cover-project9-800.webp 800w, /portfolio/generated/cover-project9-1280.webp 1280w, /portfolio/generated/cover-project9-1920.webp 1920w, /portfolio/generated/cover-project9-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project9-400.avif 400w, /portfolio/generated/cover-project9-800.avif 800w, /portfolio/generated/cover-project9-1280.avif 1280w, /portfolio/generated/cover-project9-1920.avif 1920w, /portfolio/generated/cover-project9-2048.avif 2048w",
      "alt": "Life Electronics lettering over red and white catalogue spreads."
    },
    "cover-project10.webp": {
      "src": "/portfolio/assets/images/cover-project10.webp",
      "width": 4000,
      "height": 2500,
      "webp": "/portfolio/generated/cover-project10-400.webp 400w, /portfolio/generated/cover-project10-800.webp 800w, /portfolio/generated/cover-project10-1280.webp 1280w, /portfolio/generated/cover-project10-1920.webp 1920w, /portfolio/generated/cover-project10-2048.webp 2048w",
      "avif": "/portfolio/generated/cover-project10-400.avif 400w, /portfolio/generated/cover-project10-800.avif 800w, /portfolio/generated/cover-project10-1280.avif 1280w, /portfolio/generated/cover-project10-1920.avif 1920w, /portfolio/generated/cover-project10-2048.avif 2048w",
      "alt": "Exhibition title in white over a dark halftone portrait."
    },
    "detail1.webp": {
      "src": "/portfolio/assets/images/detail1.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail1-400.webp 400w, /portfolio/generated/detail1-800.webp 800w, /portfolio/generated/detail1-1280.webp 1280w, /portfolio/generated/detail1-1920.webp 1920w, /portfolio/generated/detail1-2048.webp 2048w",
      "avif": "/portfolio/generated/detail1-400.avif 400w, /portfolio/generated/detail1-800.avif 800w, /portfolio/generated/detail1-1280.avif 1280w, /portfolio/generated/detail1-1920.avif 1920w, /portfolio/generated/detail1-2048.avif 2048w",
      "alt": "Isola Bio discovery board with survey charts and a competitor comparison."
    },
    "detail2.webp": {
      "src": "/portfolio/assets/images/detail2.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail2-400.webp 400w, /portfolio/generated/detail2-800.webp 800w, /portfolio/generated/detail2-1280.webp 1280w, /portfolio/generated/detail2-1920.webp 1920w, /portfolio/generated/detail2-2048.webp 2048w",
      "avif": "/portfolio/generated/detail2-400.avif 400w, /portfolio/generated/detail2-800.avif 800w, /portfolio/generated/detail2-1280.avif 1280w, /portfolio/generated/detail2-1920.avif 1920w, /portfolio/generated/detail2-2048.avif 2048w",
      "alt": "Navigation hierarchy and wireframe sequences for the online shop."
    },
    "detail3.webp": {
      "src": "/portfolio/assets/images/detail3.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail3-400.webp 400w, /portfolio/generated/detail3-800.webp 800w, /portfolio/generated/detail3-1280.webp 1280w, /portfolio/generated/detail3-1920.webp 1920w, /portfolio/generated/detail3-2048.webp 2048w",
      "avif": "/portfolio/generated/detail3-400.avif 400w, /portfolio/generated/detail3-800.avif 800w, /portfolio/generated/detail3-1280.avif 1280w, /portfolio/generated/detail3-1920.avif 1920w, /portfolio/generated/detail3-2048.avif 2048w",
      "alt": "Design system reference with type samples, colour scales and reusable components."
    },
    "detail4.webp": {
      "src": "/portfolio/assets/images/detail4.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail4-400.webp 400w, /portfolio/generated/detail4-800.webp 800w, /portfolio/generated/detail4-1280.webp 1280w, /portfolio/generated/detail4-1920.webp 1920w, /portfolio/generated/detail4-2048.webp 2048w",
      "avif": "/portfolio/generated/detail4-400.avif 400w, /portfolio/generated/detail4-800.avif 800w, /portfolio/generated/detail4-1280.avif 1280w, /portfolio/generated/detail4-1920.avif 1920w, /portfolio/generated/detail4-2048.avif 2048w",
      "alt": "Annotated shopping flow and summary of the moderated usability tests."
    },
    "detail5.webp": {
      "src": "/portfolio/assets/images/detail5.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail5-400.webp 400w, /portfolio/generated/detail5-800.webp 800w, /portfolio/generated/detail5-1280.webp 1280w, /portfolio/generated/detail5-1920.webp 1920w, /portfolio/generated/detail5-2048.webp 2048w",
      "avif": "/portfolio/generated/detail5-400.avif 400w, /portfolio/generated/detail5-800.avif 800w, /portfolio/generated/detail5-1280.avif 1280w, /portfolio/generated/detail5-1920.avif 1920w, /portfolio/generated/detail5-2048.avif 2048w",
      "alt": "Desktop and mobile views of the shop against a wheat field."
    },
    "detail6.webp": {
      "src": "/portfolio/assets/images/detail6.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail6-400.webp 400w, /portfolio/generated/detail6-800.webp 800w, /portfolio/generated/detail6-1280.webp 1280w, /portfolio/generated/detail6-1920.webp 1920w, /portfolio/generated/detail6-2048.webp 2048w",
      "avif": "/portfolio/generated/detail6-400.avif 400w, /portfolio/generated/detail6-800.avif 800w, /portfolio/generated/detail6-1280.avif 1280w, /portfolio/generated/detail6-1920.avif 1920w, /portfolio/generated/detail6-2048.avif 2048w",
      "alt": "Glacier user research charts and two persona boards."
    },
    "detail7.webp": {
      "src": "/portfolio/assets/images/detail7.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail7-400.webp 400w, /portfolio/generated/detail7-800.webp 800w, /portfolio/generated/detail7-1280.webp 1280w, /portfolio/generated/detail7-1920.webp 1920w, /portfolio/generated/detail7-2048.webp 2048w",
      "avif": "/portfolio/generated/detail7-400.avif 400w, /portfolio/generated/detail7-800.avif 800w, /portfolio/generated/detail7-1280.avif 1280w, /portfolio/generated/detail7-1920.avif 1920w, /portfolio/generated/detail7-2048.avif 2048w",
      "alt": "App navigation diagrams alongside initial sketches and wireframes."
    },
    "detail8.webp": {
      "src": "/portfolio/assets/images/detail8.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail8-400.webp 400w, /portfolio/generated/detail8-800.webp 800w, /portfolio/generated/detail8-1280.webp 1280w, /portfolio/generated/detail8-1920.webp 1920w, /portfolio/generated/detail8-2048.webp 2048w",
      "avif": "/portfolio/generated/detail8-400.avif 400w, /portfolio/generated/detail8-800.avif 800w, /portfolio/generated/detail8-1280.avif 1280w, /portfolio/generated/detail8-1920.avif 1920w, /portfolio/generated/detail8-2048.avif 2048w",
      "alt": "Green colour scales, icons and interface components for Glacier."
    },
    "detail9.webp": {
      "src": "/portfolio/assets/images/detail9.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail9-400.webp 400w, /portfolio/generated/detail9-800.webp 800w, /portfolio/generated/detail9-1280.webp 1280w, /portfolio/generated/detail9-1920.webp 1920w, /portfolio/generated/detail9-2048.webp 2048w",
      "avif": "/portfolio/generated/detail9-400.avif 400w, /portfolio/generated/detail9-800.avif 800w, /portfolio/generated/detail9-1280.avif 1280w, /portfolio/generated/detail9-1920.avif 1920w, /portfolio/generated/detail9-2048.avif 2048w",
      "alt": "Angled grid of phones showing the expedition feed and destination pages."
    },
    "detail10.webp": {
      "src": "/portfolio/assets/images/detail10.webp",
      "width": 8000,
      "height": 4500,
      "webp": "/portfolio/generated/detail10-400.webp 400w, /portfolio/generated/detail10-800.webp 800w, /portfolio/generated/detail10-1280.webp 1280w, /portfolio/generated/detail10-1920.webp 1920w, /portfolio/generated/detail10-2048.webp 2048w",
      "avif": "/portfolio/generated/detail10-400.avif 400w, /portfolio/generated/detail10-800.avif 800w, /portfolio/generated/detail10-1280.avif 1280w, /portfolio/generated/detail10-1920.avif 1920w, /portfolio/generated/detail10-2048.avif 2048w",
      "alt": "Eight Forward covers in two rows, each with a distinct colour and vertical title."
    },
    "detail11.webp": {
      "src": "/portfolio/assets/images/detail11.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail11-400.webp 400w, /portfolio/generated/detail11-800.webp 800w, /portfolio/generated/detail11-1280.webp 1280w, /portfolio/generated/detail11-1920.webp 1920w, /portfolio/generated/detail11-2048.webp 2048w",
      "avif": "/portfolio/generated/detail11-400.avif 400w, /portfolio/generated/detail11-800.avif 800w, /portfolio/generated/detail11-1280.avif 1280w, /portfolio/generated/detail11-1920.avif 1920w, /portfolio/generated/detail11-2048.avif 2048w",
      "alt": "Forward spread combining a headline about the future with green and red charts."
    },
    "detail12.webp": {
      "src": "/portfolio/assets/images/detail12.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail12-400.webp 400w, /portfolio/generated/detail12-800.webp 800w, /portfolio/generated/detail12-1280.webp 1280w, /portfolio/generated/detail12-1920.webp 1920w, /portfolio/generated/detail12-2048.webp 2048w",
      "avif": "/portfolio/generated/detail12-400.avif 400w, /portfolio/generated/detail12-800.avif 800w, /portfolio/generated/detail12-1280.avif 1280w, /portfolio/generated/detail12-1920.avif 1920w, /portfolio/generated/detail12-2048.avif 2048w",
      "alt": "Two-page feature on pharmaceutical spending with a red headline and line chart."
    },
    "detail13.webp": {
      "src": "/portfolio/assets/images/detail13.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail13-400.webp 400w, /portfolio/generated/detail13-800.webp 800w, /portfolio/generated/detail13-1280.webp 1280w, /portfolio/generated/detail13-1920.webp 1920w, /portfolio/generated/detail13-2048.webp 2048w",
      "avif": "/portfolio/generated/detail13-400.avif 400w, /portfolio/generated/detail13-800.avif 800w, /portfolio/generated/detail13-1280.avif 1280w, /portfolio/generated/detail13-1920.avif 1920w, /portfolio/generated/detail13-2048.avif 2048w",
      "alt": "Facing articles with orange and blue headlines and highlighted quotations."
    },
    "detail14.webp": {
      "src": "/portfolio/assets/images/detail14.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail14-400.webp 400w, /portfolio/generated/detail14-800.webp 800w, /portfolio/generated/detail14-1280.webp 1280w, /portfolio/generated/detail14-1920.webp 1920w, /portfolio/generated/detail14-2048.webp 2048w",
      "avif": "/portfolio/generated/detail14-400.avif 400w, /portfolio/generated/detail14-800.avif 800w, /portfolio/generated/detail14-1280.avif 1280w, /portfolio/generated/detail14-1920.avif 1920w, /portfolio/generated/detail14-2048.avif 2048w",
      "alt": "Close-up of the print grid and a yellow-to-red timeline."
    },
    "detail15.webp": {
      "src": "/portfolio/assets/images/detail15.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail15-400.webp 400w, /portfolio/generated/detail15-800.webp 800w, /portfolio/generated/detail15-1280.webp 1280w, /portfolio/generated/detail15-1920.webp 1920w, /portfolio/generated/detail15-2048.webp 2048w",
      "avif": "/portfolio/generated/detail15-400.avif 400w, /portfolio/generated/detail15-800.avif 800w, /portfolio/generated/detail15-1280.avif 1280w, /portfolio/generated/detail15-1920.avif 1920w, /portfolio/generated/detail15-2048.avif 2048w",
      "alt": "Three lay0ut magazine covers arranged on a blue background."
    },
    "detail16.webp": {
      "src": "/portfolio/assets/images/detail16.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail16-400.webp 400w, /portfolio/generated/detail16-800.webp 800w, /portfolio/generated/detail16-1280.webp 1280w, /portfolio/generated/detail16-1920.webp 1920w, /portfolio/generated/detail16-2048.webp 2048w",
      "avif": "/portfolio/generated/detail16-400.avif 400w, /portfolio/generated/detail16-800.avif 800w, /portfolio/generated/detail16-1280.avif 1280w, /portfolio/generated/detail16-1920.avif 1920w, /portfolio/generated/detail16-2048.avif 2048w",
      "alt": "Photographic cover alongside a spread pairing a single column of text with an illustration."
    },
    "detail17.webp": {
      "src": "/portfolio/assets/images/detail17.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail17-400.webp 400w, /portfolio/generated/detail17-800.webp 800w, /portfolio/generated/detail17-1280.webp 1280w, /portfolio/generated/detail17-1920.webp 1920w, /portfolio/generated/detail17-2048.webp 2048w",
      "avif": "/portfolio/generated/detail17-400.avif 400w, /portfolio/generated/detail17-800.avif 800w, /portfolio/generated/detail17-1280.avif 1280w, /portfolio/generated/detail17-1920.avif 1920w, /portfolio/generated/detail17-2048.avif 2048w",
      "alt": "Cover and interior spread with oversized black type and a multicolour image."
    },
    "detail18.webp": {
      "src": "/portfolio/assets/images/detail18.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail18-400.webp 400w, /portfolio/generated/detail18-800.webp 800w, /portfolio/generated/detail18-1280.webp 1280w, /portfolio/generated/detail18-1920.webp 1920w, /portfolio/generated/detail18-2048.webp 2048w",
      "avif": "/portfolio/generated/detail18-400.avif 400w, /portfolio/generated/detail18-800.avif 800w, /portfolio/generated/detail18-1280.avif 1280w, /portfolio/generated/detail18-1920.avif 1920w, /portfolio/generated/detail18-2048.avif 2048w",
      "alt": "Pale blue cover and an interior layout with a cyan image and bold headline."
    },
    "detail19.webp": {
      "src": "/portfolio/assets/images/detail19.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail19-400.webp 400w, /portfolio/generated/detail19-800.webp 800w, /portfolio/generated/detail19-1280.webp 1280w, /portfolio/generated/detail19-1920.webp 1920w, /portfolio/generated/detail19-2048.webp 2048w",
      "avif": "/portfolio/generated/detail19-400.avif 400w, /portfolio/generated/detail19-800.avif 800w, /portfolio/generated/detail19-1280.avif 1280w, /portfolio/generated/detail19-1920.avif 1920w, /portfolio/generated/detail19-2048.avif 2048w",
      "alt": "Wood-grain guitar book cover and open spread with instrument photographs and captions."
    },
    "detail20.webp": {
      "src": "/portfolio/assets/images/detail20.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail20-400.webp 400w, /portfolio/generated/detail20-800.webp 800w, /portfolio/generated/detail20-1280.webp 1280w, /portfolio/generated/detail20-1920.webp 1920w, /portfolio/generated/detail20-2048.webp 2048w",
      "avif": "/portfolio/generated/detail20-400.avif 400w, /portfolio/generated/detail20-800.avif 800w, /portfolio/generated/detail20-1280.avif 1280w, /portfolio/generated/detail20-1920.avif 1920w, /portfolio/generated/detail20-2048.avif 2048w",
      "alt": "Sample interior pages and a grid of Flacowski covers on purple wood."
    },
    "detail21.webp": {
      "src": "/portfolio/assets/images/detail21.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail21-400.webp 400w, /portfolio/generated/detail21-800.webp 800w, /portfolio/generated/detail21-1280.webp 1280w, /portfolio/generated/detail21-1920.webp 1920w, /portfolio/generated/detail21-2048.webp 2048w",
      "avif": "/portfolio/generated/detail21-400.avif 400w, /portfolio/generated/detail21-800.avif 800w, /portfolio/generated/detail21-1280.avif 1280w, /portfolio/generated/detail21-1920.avif 1920w, /portfolio/generated/detail21-2048.avif 2048w",
      "alt": "Cassandra identity and folded poster design over a dark installation view."
    },
    "detail22.webp": {
      "src": "/portfolio/assets/images/detail22.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail22-400.webp 400w, /portfolio/generated/detail22-800.webp 800w, /portfolio/generated/detail22-1280.webp 1280w, /portfolio/generated/detail22-1920.webp 1920w, /portfolio/generated/detail22-2048.webp 2048w",
      "avif": "/portfolio/generated/detail22-400.avif 400w, /portfolio/generated/detail22-800.avif 800w, /portfolio/generated/detail22-1280.avif 1280w, /portfolio/generated/detail22-1920.avif 1920w, /portfolio/generated/detail22-2048.avif 2048w",
      "alt": "Two views of the folded programme showing text panels and the photographic front."
    },
    "detail23.webp": {
      "src": "/portfolio/assets/images/detail23.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail23-400.webp 400w, /portfolio/generated/detail23-800.webp 800w, /portfolio/generated/detail23-1280.webp 1280w, /portfolio/generated/detail23-1920.webp 1920w, /portfolio/generated/detail23-2048.webp 2048w",
      "avif": "/portfolio/generated/detail23-400.avif 400w, /portfolio/generated/detail23-800.avif 800w, /portfolio/generated/detail23-1280.avif 1280w, /portfolio/generated/detail23-1920.avif 1920w, /portfolio/generated/detail23-2048.avif 2048w",
      "alt": "Sócrates logo beside the yellow and teal football festival poster."
    },
    "detail24.webp": {
      "src": "/portfolio/assets/images/detail24.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail24-400.webp 400w, /portfolio/generated/detail24-800.webp 800w, /portfolio/generated/detail24-1280.webp 1280w, /portfolio/generated/detail24-1920.webp 1920w, /portfolio/generated/detail24-2048.webp 2048w",
      "avif": "/portfolio/generated/detail24-400.avif 400w, /portfolio/generated/detail24-800.avif 800w, /portfolio/generated/detail24-1280.avif 1280w, /portfolio/generated/detail24-1920.avif 1920w, /portfolio/generated/detail24-2048.avif 2048w",
      "alt": "Festival programme with a green portrait, event schedule and football illustration."
    },
    "detail25.webp": {
      "src": "/portfolio/assets/images/detail25.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail25-400.webp 400w, /portfolio/generated/detail25-800.webp 800w, /portfolio/generated/detail25-1280.webp 1280w, /portfolio/generated/detail25-1920.webp 1920w, /portfolio/generated/detail25-2048.webp 2048w",
      "avif": "/portfolio/generated/detail25-400.avif 400w, /portfolio/generated/detail25-800.avif 800w, /portfolio/generated/detail25-1280.avif 1280w, /portfolio/generated/detail25-1920.avif 1920w, /portfolio/generated/detail25-2048.avif 2048w",
      "alt": "Life Electronics printed brochures and red-framed technical sheets."
    },
    "detail26.webp": {
      "src": "/portfolio/assets/images/detail26.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail26-400.webp 400w, /portfolio/generated/detail26-800.webp 800w, /portfolio/generated/detail26-1280.webp 1280w, /portfolio/generated/detail26-1920.webp 1920w, /portfolio/generated/detail26-2048.webp 2048w",
      "avif": "/portfolio/generated/detail26-400.avif 400w, /portfolio/generated/detail26-800.avif 800w, /portfolio/generated/detail26-1280.avif 1280w, /portfolio/generated/detail26-1920.avif 1920w, /portfolio/generated/detail26-2048.avif 2048w",
      "alt": "Stacked Life product packaging and a technical device box."
    },
    "detail27.webp": {
      "src": "/portfolio/assets/images/detail27.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail27-400.webp 400w, /portfolio/generated/detail27-800.webp 800w, /portfolio/generated/detail27-1280.webp 1280w, /portfolio/generated/detail27-1920.webp 1920w, /portfolio/generated/detail27-2048.webp 2048w",
      "avif": "/portfolio/generated/detail27-400.avif 400w, /portfolio/generated/detail27-800.avif 800w, /portfolio/generated/detail27-1280.avif 1280w, /portfolio/generated/detail27-1920.avif 1920w, /portfolio/generated/detail27-2048.avif 2048w",
      "alt": "Black, white and red exhibition wordmark with monochrome variations."
    },
    "detail28.webp": {
      "src": "/portfolio/assets/images/detail28.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail28-400.webp 400w, /portfolio/generated/detail28-800.webp 800w, /portfolio/generated/detail28-1280.webp 1280w, /portfolio/generated/detail28-1920.webp 1920w, /portfolio/generated/detail28-2048.webp 2048w",
      "avif": "/portfolio/generated/detail28-400.avif 400w, /portfolio/generated/detail28-800.avif 800w, /portfolio/generated/detail28-1280.avif 1280w, /portfolio/generated/detail28-1920.avif 1920w, /portfolio/generated/detail28-2048.avif 2048w",
      "alt": "Dark exhibition poster with a halftone portrait in a red street frame."
    },
    "detail29.webp": {
      "src": "/portfolio/assets/images/detail29.webp",
      "width": 4000,
      "height": 2250,
      "webp": "/portfolio/generated/detail29-400.webp 400w, /portfolio/generated/detail29-800.webp 800w, /portfolio/generated/detail29-1280.webp 1280w, /portfolio/generated/detail29-1920.webp 1920w, /portfolio/generated/detail29-2048.webp 2048w",
      "avif": "/portfolio/generated/detail29-400.avif 400w, /portfolio/generated/detail29-800.avif 800w, /portfolio/generated/detail29-1280.avif 1280w, /portfolio/generated/detail29-1920.avif 1920w, /portfolio/generated/detail29-2048.avif 2048w",
      "alt": "Exhibition banners, signboards and printed stationery shown in elevation."
    },
    "Logo1.webp": {
      "src": "/portfolio/assets/images/Logo1.webp",
      "width": 300,
      "height": 60,
      "webp": "/portfolio/generated/Logo1-300.webp 300w",
      "avif": "/portfolio/generated/Logo1-300.avif 300w",
      "alt": ""
    },
    "Logo2.webp": {
      "src": "/portfolio/assets/images/Logo2.webp",
      "width": 701,
      "height": 225,
      "webp": "/portfolio/generated/Logo2-400.webp 400w, /portfolio/generated/Logo2-701.webp 701w",
      "avif": "/portfolio/generated/Logo2-400.avif 400w, /portfolio/generated/Logo2-701.avif 701w",
      "alt": ""
    },
    "Logo3.webp": {
      "src": "/portfolio/assets/images/Logo3.webp",
      "width": 500,
      "height": 52,
      "webp": "/portfolio/generated/Logo3-400.webp 400w, /portfolio/generated/Logo3-500.webp 500w",
      "avif": "/portfolio/generated/Logo3-400.avif 400w, /portfolio/generated/Logo3-500.avif 500w",
      "alt": ""
    },
    "Logo4.webp": {
      "src": "/portfolio/assets/images/Logo4.webp",
      "width": 534,
      "height": 200,
      "webp": "/portfolio/generated/Logo4-400.webp 400w, /portfolio/generated/Logo4-534.webp 534w",
      "avif": "/portfolio/generated/Logo4-400.avif 400w, /portfolio/generated/Logo4-534.avif 534w",
      "alt": ""
    },
    "Logo5.webp": {
      "src": "/portfolio/assets/images/Logo5.webp",
      "width": 400,
      "height": 134,
      "webp": "/portfolio/generated/Logo5-400.webp 400w",
      "avif": "/portfolio/generated/Logo5-400.avif 400w",
      "alt": ""
    },
    "Logo6.webp": {
      "src": "/portfolio/assets/images/Logo6.webp",
      "width": 1800,
      "height": 273,
      "webp": "/portfolio/generated/Logo6-400.webp 400w, /portfolio/generated/Logo6-800.webp 800w, /portfolio/generated/Logo6-1280.webp 1280w, /portfolio/generated/Logo6-1800.webp 1800w",
      "avif": "/portfolio/generated/Logo6-400.avif 400w, /portfolio/generated/Logo6-800.avif 800w, /portfolio/generated/Logo6-1280.avif 1280w, /portfolio/generated/Logo6-1800.avif 1800w",
      "alt": ""
    },
    "Logo7.webp": {
      "src": "/portfolio/assets/images/Logo7.webp",
      "width": 757,
      "height": 387,
      "webp": "/portfolio/generated/Logo7-400.webp 400w, /portfolio/generated/Logo7-757.webp 757w",
      "avif": "/portfolio/generated/Logo7-400.avif 400w, /portfolio/generated/Logo7-757.avif 757w",
      "alt": ""
    },
    "Logo8.webp": {
      "src": "/portfolio/assets/images/Logo8.webp",
      "width": 1177,
      "height": 395,
      "webp": "/portfolio/generated/Logo8-400.webp 400w, /portfolio/generated/Logo8-800.webp 800w, /portfolio/generated/Logo8-1177.webp 1177w",
      "avif": "/portfolio/generated/Logo8-400.avif 400w, /portfolio/generated/Logo8-800.avif 800w, /portfolio/generated/Logo8-1177.avif 1177w",
      "alt": ""
    },
    "Logo9.webp": {
      "src": "/portfolio/assets/images/Logo9.webp",
      "width": 177,
      "height": 77,
      "webp": "/portfolio/generated/Logo9-177.webp 177w",
      "avif": "/portfolio/generated/Logo9-177.avif 177w",
      "alt": ""
    },
    "Logo10.webp": {
      "src": "/portfolio/assets/images/Logo10.webp",
      "width": 472,
      "height": 237,
      "webp": "/portfolio/generated/Logo10-400.webp 400w, /portfolio/generated/Logo10-472.webp 472w",
      "avif": "/portfolio/generated/Logo10-400.avif 400w, /portfolio/generated/Logo10-472.avif 472w",
      "alt": ""
    },
    "Logo12.webp": {
      "src": "/portfolio/assets/images/Logo12.webp",
      "width": 1773,
      "height": 231,
      "webp": "/portfolio/generated/Logo12-400.webp 400w, /portfolio/generated/Logo12-800.webp 800w, /portfolio/generated/Logo12-1280.webp 1280w, /portfolio/generated/Logo12-1773.webp 1773w",
      "avif": "/portfolio/generated/Logo12-400.avif 400w, /portfolio/generated/Logo12-800.avif 800w, /portfolio/generated/Logo12-1280.avif 1280w, /portfolio/generated/Logo12-1773.avif 1773w",
      "alt": ""
    },
    "Logo13.webp": {
      "src": "/portfolio/assets/images/Logo13.webp",
      "width": 1299,
      "height": 353,
      "webp": "/portfolio/generated/Logo13-400.webp 400w, /portfolio/generated/Logo13-800.webp 800w, /portfolio/generated/Logo13-1280.webp 1280w, /portfolio/generated/Logo13-1299.webp 1299w",
      "avif": "/portfolio/generated/Logo13-400.avif 400w, /portfolio/generated/Logo13-800.avif 800w, /portfolio/generated/Logo13-1280.avif 1280w, /portfolio/generated/Logo13-1299.avif 1299w",
      "alt": ""
    },
    "profile.webp": {
      "src": "/portfolio/assets/images/profile.webp",
      "width": 1298,
      "height": 1294,
      "webp": "/portfolio/generated/profile-400.webp 400w, /portfolio/generated/profile-800.webp 800w, /portfolio/generated/profile-1280.webp 1280w, /portfolio/generated/profile-1298.webp 1298w",
      "avif": "/portfolio/generated/profile-400.avif 400w, /portfolio/generated/profile-800.avif 800w, /portfolio/generated/profile-1280.avif 1280w, /portfolio/generated/profile-1298.avif 1298w",
      "alt": ""
    }
  }
}
````

## src/hooks/useMotionPref.js

Sincronizza impostazione locale e preferenza del sistema, con disiscrizione condivisa.

````js
import { useSyncExternalStore } from 'react'
const KEY = 'reduce-motion'
const listeners = new Set()
const query =
  typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
let preference = false
try {
  preference = window.localStorage.getItem(KEY) === '1'
} catch {}
function notify() {
  document.documentElement.classList.toggle('no-motion', preference)
  for (const callback of listeners) callback()
}
function onStorage(e) {
  if (e.key === KEY || e.key === null) {
    preference = e.newValue === '1'
    notify()
  }
}
function subscribe(fn) {
  if (!listeners.size) {
    query?.addEventListener('change', notify)
    window.addEventListener('storage', onStorage)
  }
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
    if (!listeners.size) {
      query?.removeEventListener('change', notify)
      window.removeEventListener('storage', onStorage)
    }
  }
}
if (query) notify()
export function setMotionOff(value) {
  preference = Boolean(value)
  try {
    if (preference) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {}
  notify()
}
const server = () => true
export function useMotionOff() {
  return useSyncExternalStore(
    subscribe,
    () => preference,
    () => false,
  )
}
export default function useMotionPref() {
  return useSyncExternalStore(subscribe, () => preference || !!query?.matches, server)
}

````

## src/hooks/usePageTitle.js

Aggiorna head e grafo strutturato dopo la navigazione in pagina.

````js
import { useEffect } from 'react'
import { headData } from '../utils/seo'
export default function usePageTitle(page) {
  useEffect(() => {
    const data = headData(page)
    document.title = data.title
    document.head.querySelectorAll('[data-portfolio]').forEach((node) => node.remove())
    const add = (tag, attrs, text = '') => {
      const el = document.createElement(tag)
      el.dataset.portfolio = ''
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
      el.textContent = text
      document.head.append(el)
    }
    for (const [key, value, content] of data.items) add('meta', { [key]: value, content })
    if (data.canonical) add('link', { rel: 'canonical', href: data.canonical })
    if (data.ld) add('script', { type: 'application/ld+json' }, data.ld)
  }, [page])
}

````

## src/hooks/useReady.js

Mantiene coerenti il primo rendering nel browser e il markup statico.

````js
import { useEffect, useState } from 'react'
export function useReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return ready
}

````

## src/index.css

Consolida in un’unica cascata colori, tipografia, layout, stati, stampa, moto e contrasto.

````css
@font-face {
  font-family: Inter;
  src: url('/generated/inter-latin.woff2') format('woff2');
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: 'Inter Fallback';
  src: local('Arial');
  size-adjust: 107.4%;
  ascent-override: 90.2%;
  descent-override: 22.48%;
  line-gap-override: 0%;
}
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --site-red: #f54b32;
  --site-black: #000000;
  --site-red-rgb: 245 75 50;
  --site-background: #f5f5f5;
  --site-background-rgb: 245 245 245;
  --site-soft-paper: #e9e9e9;
  --site-ink: var(--site-black);
  --site-ink-rgb: 0 0 0;
  --site-paper: var(--site-background);
  --site-max: 1600px;
  --site-gutter: clamp(1.25rem, 4vw, 4rem);
  --site-rule: rgb(var(--site-ink-rgb)/0.25);
  --site-section: clamp(4rem, 7.2vw, 7.5rem);
  --site-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --site-duration: 280ms;
  --gap: clamp(1.25rem, 2.4vw, 2.5rem);
  --nav: clamp(4.5rem, 6.1vw, 6rem);
  color-scheme: light;
  scroll-padding-top: calc(var(--nav) + 1rem);
}
body {
  font-family: Inter, 'Inter Fallback', system-ui, sans-serif;
  background: var(--site-background);
  color: var(--site-ink);
  -webkit-font-smoothing: antialiased;
  font-size: 1rem;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.on-dark {
  --site-ink: var(--site-background);
  --site-ink-rgb: 245 245 245;
  --site-paper: var(--site-black);
  --site-rule: rgb(245 245 245/0.36);
  background: var(--site-paper);
  color: var(--site-ink);
}
.on-accent {
  --site-paper: var(--site-red);
  background: var(--site-paper);
  color: var(--site-black);
}
::selection {
  background: var(--site-red);
  color: var(--site-black);
}
.on-accent ::selection {
  background: var(--site-black);
  color: var(--site-background);
}
:focus-visible {
  outline: 3px solid var(--site-ink);
  outline-offset: 4px;
}
#main:focus,
#work:focus {
  outline: none;
}
:where(a, button, summary, input, textarea) {
  touch-action: manipulation;
  scroll-margin-block: 1rem;
}
button,
summary {
  cursor: pointer;
}
button:disabled,
button[aria-disabled='true'] {
  cursor: wait;
}
button:active,
a:active {
  opacity: 0.82;
}
:where(h1, h2, h3, p, div, section, article, aside, nav, dl, fieldset, figure) {
  min-width: 0;
}
p {
  text-wrap: pretty;
}
svg {
  flex-shrink: 0;
}
[hidden] {
  display: none !important;
}
.site-container {
  width: 100%;
  margin-inline: auto;
  max-width: var(--site-max);
  padding-inline: var(--site-gutter);
}
.studio-section {
  padding-block: var(--site-section);
}
.page-shell {
  min-height: 75svh;
  padding-block: clamp(2rem, 4vw, 4rem) var(--site-section);
}
.type-meta {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(0.75rem, 0.89vw, 0.9rem);
  line-height: 1.45;
  letter-spacing: 0.045em;
  font-weight: 500;
  text-transform: uppercase;
}
.type-display,
.studio-page-title,
.type-section,
.type-project,
.type-stat {
  font-weight: 655;
  line-height: 1.01;
  letter-spacing: -0.061em;
}
.type-display {
  font-size: clamp(2.65rem, 6.8vw, 7.1rem);
}
.studio-page-title {
  font-size: clamp(3.55rem, 9.4vw, 9.4rem);
}
.type-section {
  font-size: clamp(1.85rem, 3.2vw, 3.4rem);
  letter-spacing: -0.05em;
  line-height: 1.08;
}
.type-project {
  font-size: clamp(1.45rem, 2.35vw, 2.45rem);
  letter-spacing: -0.042em;
  line-height: 1.12;
}
.reading-copy,
.folio-hero-intro {
  font-size: clamp(1rem, 1.3vw, 1.2rem);
  line-height: 1.58;
  max-width: 58ch;
  letter-spacing: -0.016em;
}
.hero-period,
.wordmark-mark {
  color: var(--site-red);
}
.studio-index,
.folio-hero-top {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  align-items: center;
}
.studio-index {
  grid-template-columns: minmax(5rem, 0.45fr) 1fr 1fr;
  border-top: 1px solid currentColor;
  padding-top: 1rem;
  margin-bottom: clamp(2rem, 4vw, 4.2rem);
}
.studio-index span:last-child,
.folio-hero-top span:last-child {
  text-align: right;
}
.studio-index span:first-child::before,
.availability::before,
.section-index::before {
  content: '';
  display: inline-block;
  width: 0.64em;
  height: 0.64em;
  border-radius: 50%;
  background: var(--site-red);
  margin-right: 0.75em;
  vertical-align: 0.06em;
}
.on-accent .studio-index span:first-child::before {
  background: currentColor;
}
.page-header {
  display: grid;
  grid-template-columns: 1.75fr 1fr;
  gap: var(--gap);
  align-items: end;
  margin-bottom: var(--site-section);
}
.page-header .type-meta {
  margin-bottom: 1.5rem;
}
.page-header .site-action {
  margin-top: 1.5rem;
}
.split-heading,
.studio-project-caption,
.dialog-head,
.gallery-controls,
.nav-inner,
.footer-baseline,
.intent-links {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gap);
}
.split-heading {
  align-items: end;
  flex-wrap: wrap;
  margin-bottom: clamp(2rem, 4vw, 4rem);
}
.split-heading > .reading-copy {
  max-width: 35ch;
}
.skip {
  position: fixed;
  top: 0.7rem;
  left: 1rem;
  z-index: 110;
  color: var(--site-background);
  background: var(--site-black);
  padding: 0.75rem 1rem;
  transform: translateY(-160%);
}
.skip:focus {
  transform: none;
}
.site-nav {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--site-background);
}
.nav-inner {
  min-height: var(--nav);
}
.nav-wordmark {
  font-weight: 770;
  font-size: clamp(1.48rem, 2.12vw, 2.2rem);
  letter-spacing: -0.065em;
  line-height: 1.16;
  display: inline-block;
}
.nav-wordmark .wordmark-mark {
  font-size: 1.12em;
}
.desktop-nav-links {
  display: flex;
  align-items: center;
  gap: clamp(2rem, 3.5vw, 4rem);
}
.nav-link,
.nav-contact,
.menu-toggle {
  min-height: 44px;
  display: inline-flex;
  gap: 0.8rem;
  align-items: center;
  font-size: 1rem;
  letter-spacing: -0.02em;
  font-weight: 560;
  text-transform: lowercase;
}
.nav-link[aria-current],
.nav-contact[aria-current] {
  text-decoration: underline;
  text-underline-offset: 0.35em;
}
.nav-contact {
  background: var(--site-red);
  border-radius: 4rem;
  padding: 0.6rem 1.15rem;
  transition:
    background var(--site-duration),
    color var(--site-duration);
}
.menu-toggle {
  display: none;
}
.progress {
  position: absolute;
  height: 2px;
  bottom: 0;
  left: 0;
  width: 100%;
  background: var(--site-red);
  transform-origin: left;
  transform: scaleX(0);
}
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    html:not(.no-motion) .progress {
      animation: progress linear both;
      animation-timeline: scroll(root);
    }
  }
}
@keyframes progress {
  to {
    transform: scaleX(1);
  }
}
.site-action,
.icon-button,
.action-icon,
.copy-action,
.motion-toggle,
.work-filter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  min-height: 44px;
  font-weight: 575;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.site-action,
.text-link {
  max-width: 100%;
}
.site-action {
  font-size: 1rem;
  text-align: left;
}
.action-icon,
.icon-button {
  width: 2.75rem;
  border-radius: 50%;
  border: 1px solid currentColor;
}
.action-icon {
  min-height: 2.35rem;
  width: 2.35rem;
}
.magnetic {
  display: inline-flex;
  transition: transform 0.19s var(--site-ease);
}
.primary-action {
  justify-content: space-between;
  border-radius: 4rem;
  padding: 0.42rem 0.45rem 0.42rem 1.22rem;
  gap: 1.15rem;
  color: var(--site-black);
  background: var(--site-red);
  transition:
    background 0.22s,
    color 0.22s;
}
.primary-action .action-icon {
  background: var(--site-black);
  color: var(--site-background);
  border: 0;
}
.roll-text {
  position: relative;
  display: inline-flex;
  overflow: hidden;
  padding-block: 0.1em;
}
.roll-text-primary,
.roll-text-copy {
  display: block;
  transition: transform 0.35s var(--site-ease);
}
.roll-text-copy {
  position: absolute;
  inset: 0.1em 0;
  transform: translateY(120%);
}
.text-link,
.site-footer a:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.22em;
}
button.text-link {
  min-height: 44px;
}
.cursor-ring {
  display: grid;
  place-items: center;
  position: fixed;
  z-index: 40;
  pointer-events: none;
  top: 0;
  left: 0;
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  color: var(--site-black);
  background: var(--site-red);
  font-size: 0.875rem;
  font-weight: 620;
}
.folio-hero {
  padding-block: clamp(1rem, 2vw, 2rem) clamp(2.5rem, 5vw, 5rem);
}
.folio-hero-top {
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--site-rule);
}
.local-time {
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.folio-hero-composition {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 23%;
  align-items: center;
  gap: 1.5rem;
  padding-block: clamp(2.75rem, 4.2vw, 4.25rem) clamp(3rem, 5.5vw, 5.5rem);
}
.folio-title {
  font-size: clamp(4rem, 15.1vw, 15.1rem);
  letter-spacing: -0.065em;
  line-height: 0.888;
  font-weight: 745;
  margin-left: -0.055em;
}
.folio-title > span {
  display: block;
}
.folio-hero-side {
  display: flex;
  align-self: stretch;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  padding-top: 0.45rem;
  gap: 1.5rem;
}
.folio-sign {
  width: clamp(6rem, 15.3vw, 15.3rem);
  color: var(--site-red);
  transition: transform 0.8s var(--site-ease);
}
.folio-disciplines {
  display: grid;
  gap: 0.35rem;
}
.folio-hero-bottom {
  display: grid;
  grid-template-columns: 1.1fr 1.15fr auto;
  gap: 3vw;
  padding-top: 1.55rem;
  border-top: 1px solid var(--site-rule);
}
.folio-payoff {
  font-size: clamp(1.65rem, 2.6vw, 2.75rem);
  letter-spacing: -0.054em;
  font-weight: 620;
  line-height: 1.09;
}
.folio-hero-actions {
  display: grid;
  gap: 0.5rem;
  justify-items: start;
}
.folio-hero-actions .studio-link {
  padding-inline: 0.4rem;
  font-size: 0.95rem;
}
.folio-hero-actions .studio-link .action-icon {
  border: none;
  width: auto;
}
.folio-about {
  padding-top: 2rem;
  padding-bottom: 0;
}
.studio-about-grid,
.case-section,
.bio-grid,
.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: clamp(1.75rem, 5vw, 5.25rem);
}
.studio-about-grid {
  align-items: center;
  grid-template-columns: 1.6fr 1fr;
}
.studio-about-grid .reading-copy {
  margin-block: 2rem;
  max-width: 44ch;
}
.studio-marked {
  text-decoration: underline 0.055em var(--site-red);
  text-underline-offset: 0.1em;
}
.studio-portrait-frame {
  position: relative;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  background: var(--site-soft-paper);
  overflow: hidden;
}
.studio-portrait-frame picture,
.studio-portrait-frame img,
.project-image,
.project-image img,
.index-art,
.index-art svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.studio-portrait-fallback {
  font-size: clamp(5rem, 15vw, 15rem);
  font-weight: 780;
  letter-spacing: -0.1em;
}
.studio-portrait-fallback span {
  color: var(--site-red);
}
.guides {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.guides i + i {
  border-left: 1px solid rgb(0 0 0/0.1);
}
.studio-project-grid,
.gallery-grid,
.form-grid,
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 5rem) var(--gap);
}
.studio-project-link {
  display: block;
}
.project-cover {
  position: relative;
  background: var(--site-soft-paper);
  aspect-ratio: 4/3;
  overflow: hidden;
  isolation: isolate;
}
.project-image,
.index-art {
  display: block;
  position: absolute;
  inset: 0;
}
.project-image img,
.index-art svg,
.studio-project-caption svg {
  transition: transform 0.6s var(--site-ease);
}
.index-art {
  color: var(--site-black);
  background: var(--site-red);
}
.tone-0 {
  background: var(--site-black);
  color: var(--site-red);
}
.tone-1 {
  background: var(--site-soft-paper);
  color: var(--site-black);
}
.folio-cover-number {
  position: absolute;
  left: 1rem;
  top: 1rem;
  padding: 0.48rem 0.7rem;
  background: var(--site-background);
  color: var(--site-black);
}
.studio-project-caption {
  align-items: flex-start;
  padding-block: 1.25rem;
  border-bottom: 1px solid var(--site-rule);
}
.studio-project-caption .type-meta {
  margin-bottom: 0.4rem;
}
.studio-project-caption svg {
  margin-top: 0.2rem;
}
.studio-work-end {
  display: flex;
  justify-content: flex-end;
  margin-top: 3rem;
}
.work-filters {
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;
}
.work-filter {
  border-radius: 50px;
  border: 1px solid currentColor;
  padding: 0.75rem 1.1rem;
  font-size: 0.95rem;
}
.work-filter span {
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}
.work-filter[aria-pressed='true'] {
  color: var(--site-background);
  background: var(--site-black);
}
.work-result {
  margin-block: 1.4rem;
}
.studio-case .studio-index {
  margin-top: 2.5rem;
}
.studio-case-title {
  font-size: clamp(3rem, 8vw, 8rem);
  max-width: 20ch;
  text-wrap: balance;
}
.case-intro {
  font-size: clamp(1.5rem, 3.1vw, 3rem);
  letter-spacing: -0.045em;
  line-height: 1.17;
  max-width: 38ch;
  margin-block: 2rem var(--site-section);
}
.studio-case-cover {
  margin-bottom: 3rem;
  position: relative;
}
.studio-case-cover img,
.case-gallery img {
  width: 100%;
  height: auto;
}
.studio-case-cover .index-art {
  position: relative;
  aspect-ratio: 4/3;
}
.case-section,
.case-gallery {
  border-top: 1px solid var(--site-rule);
  align-items: start;
  padding-block: clamp(1.8rem, 4.5vw, 4.5rem);
}
.case-section > .type-meta {
  padding-top: 0.42em;
}
.case-section > p {
  font-size: clamp(1.25rem, 2.1vw, 2.15rem);
  line-height: 1.38;
  letter-spacing: -0.035em;
  max-width: 47ch;
}
.case-section .site-action {
  justify-self: start;
}
.studio-related,
.gallery-grid {
  margin-top: 3rem;
}
.wide {
  grid-column: 1/-1;
}
.gallery-grid a {
  display: block;
}
.gallery-grid .type-meta {
  display: block;
  margin-top: 1rem;
}
html:has(dialog[open]) {
  overflow: hidden;
}
dialog {
  background: var(--site-background);
  color: var(--site-black);
  width: min(96vw, 72rem);
  max-width: 100%;
  max-height: 96dvh;
  margin: auto;
  overscroll-behavior: contain;
}
dialog::backdrop {
  background: rgb(0 0 0/0.76);
}
.dialog-inner {
  padding: 1.25rem;
}
.dialog-head {
  margin-bottom: 1.25rem;
}
#mobile-menu {
  width: 100%;
  margin: 0 auto;
}
#mobile-menu nav {
  display: grid;
}
#mobile-menu .nav-link,
#mobile-menu .nav-contact {
  font-size: 2rem;
  border-top: 1px solid var(--site-rule);
  padding: 1rem 0;
}
#mobile-menu .nav-contact {
  background: none;
  color: inherit;
  border-radius: 0;
}
.lightbox-image {
  object-fit: contain;
  max-height: 62dvh;
  margin: auto;
}
.gallery-controls {
  margin: 1rem auto;
  max-width: 20rem;
  justify-content: center;
}
.folio-expertise {
  padding-top: 0;
}
.folio-disciplines-grid,
.footer-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--gap);
  margin-top: 3rem;
}
.folio-discipline-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-top: 1px solid var(--site-rule);
  padding-top: 2rem;
}
.folio-discipline-sign {
  width: clamp(4rem, 5vw, 5.5rem);
  color: var(--site-red);
  margin-bottom: 2rem;
}
.folio-discipline-card .reading-copy {
  margin-block: 1rem 2rem;
  max-width: 34ch;
}
.folio-discipline-card a {
  margin-top: auto;
}
.stats-grid {
  padding-block: 3rem;
  border-block: 1px solid var(--site-rule);
  margin-bottom: 2rem;
}
.stats-grid div {
  display: flex;
  flex-direction: column-reverse;
  gap: 1rem;
}
.type-stat {
  font-size: clamp(5rem, 11vw, 11rem);
  font-variant-numeric: tabular-nums;
}
.folio-career-row {
  display: grid;
  grid-template-columns: 0.9fr 1.4fr 1.1fr;
  gap: var(--gap);
  align-items: center;
  padding-block: 1.75rem;
  border-bottom: 1px solid var(--site-rule);
}
.client-window,
.tape-section {
  overflow: hidden;
}
.static-logos ul {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.client-window li {
  display: grid;
  place-items: center;
  min-height: 8rem;
  border-block-start: 1px solid var(--site-rule);
  text-align: center;
  font-size: clamp(1.05rem, 1.8vw, 1.9rem);
  line-height: 1.2;
  font-weight: 625;
  letter-spacing: -0.04em;
  padding: 1rem;
}
.client-window img {
  width: 100%;
  max-width: 11rem;
  height: 5rem;
  object-fit: contain;
}
.marquee-track,
.marquee-track ul,
.tape-section,
.tape-track {
  display: flex;
}
.marquee-track {
  width: max-content;
  animation: clients 48s linear infinite;
}
.marquee-track li {
  width: clamp(14rem, 22vw, 23rem);
}
@keyframes clients {
  to {
    transform: translateX(-50%);
  }
}
.tape-track {
  flex: none;
  gap: 2rem;
  align-items: center;
  padding: 0.85rem 2rem 0.85rem 0;
  border-bottom: 1px solid currentColor;
}
.tape-track span::before {
  content: '×';
  margin-inline-end: 2rem;
}
.intent-links {
  margin-top: 3rem;
  flex-wrap: wrap;
}
.intent-links .site-action {
  font-size: clamp(1.12rem, 1.6vw, 1.5rem);
  gap: 1em;
}
.bio-grid,
.contact-grid {
  align-items: start;
}
.bio-sidebar,
.contact-sidebar {
  padding: clamp(1.3rem, 2.4vw, 2.75rem);
}
.cv-block {
  margin-bottom: 3.5rem;
}
.bio-sidebar .cv-block {
  margin-bottom: 0;
}
.cv-block .split-heading {
  margin-bottom: 1rem;
  gap: 0.5rem;
}
.cv-block .text-link {
  font-size: 0.875rem;
}
.cv-block details {
  border-top: 1px solid var(--site-rule);
}
.cv-block details:last-child {
  border-bottom: 1px solid var(--site-rule);
}
.cv-block summary {
  display: grid;
  gap: 0.6rem 1rem;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  list-style: none;
  padding-block: 1.45rem;
}
summary::-webkit-details-marker {
  display: none;
}
.cv-block summary .type-meta {
  grid-column: 1/-1;
}
.cv-block summary::after {
  content: '+';
  font-size: 1.5rem;
  border: 1px solid currentColor;
  border-radius: 50%;
  width: 2.1rem;
  height: 2.1rem;
  display: grid;
  place-content: center;
}
.cv-block details[open] summary::after {
  content: '−';
}
.cv-block .type-project {
  font-size: clamp(1.3rem, 1.9vw, 2rem);
}
.cv-details {
  padding-bottom: 1.4rem;
}
.cv-points {
  list-style: disc;
  padding-left: 1.1rem;
  max-width: 66ch;
  margin-top: 1.25rem;
}
.cv-points li + li,
.cv-details > div + div {
  margin-top: 0.65rem;
}
.skills {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-top: 0.85rem;
}
.skills li {
  font-size: 0.875rem;
  border: 1px solid var(--site-rule);
  padding: 0.45rem 0.8rem;
  border-radius: 2rem;
}
.contact-sidebar > a,
.site-footer nav a,
.site-footer li a {
  display: flex;
  align-items: center;
  min-height: 44px;
  width: fit-content;
}
.contact-sidebar h2,
.contact-form-panel h2 {
  margin-bottom: 1.6rem;
}
.contact-form-panel .reading-copy {
  margin-bottom: 2rem;
}
.form-grid {
  min-inline-size: 0;
  gap: 1.8rem var(--gap);
  margin-bottom: 2rem;
}
.contact-field {
  display: block;
  width: 100%;
  font-size: 1rem;
  border: none;
  border-bottom: 1px solid currentColor;
  padding: 0.75rem 0.4rem;
  background: transparent;
  border-radius: 0;
}
textarea.contact-field {
  resize: vertical;
  min-height: 8rem;
  margin-top: 0.55rem;
  border: 1px solid currentColor;
  padding: 1rem;
}
.contact-field[aria-invalid='true'] {
  border-bottom: 3px solid currentColor;
}
.field-error,
.draft,
[role='alert'] {
  border-left: 4px solid var(--site-red);
  padding-left: 0.8rem;
  margin-top: 0.7rem;
  font-weight: 560;
}
.legal-page .reading-copy p + p {
  margin-top: 1rem;
}
.site-footer {
  padding-block: clamp(2rem, 4vw, 4rem) 2rem;
}
.footer-grid {
  grid-template-columns: 2fr 1fr 1fr;
  margin: 0 0 2.5rem;
}
.contact-sidebar > a,
.site-footer li a {
  gap: 0.4rem;
}
.footer-grid h2 {
  border-bottom: 1px solid var(--site-rule);
  padding-bottom: 1rem;
  margin-bottom: 0.5rem;
}
.footer-baseline {
  flex-wrap: wrap;
  padding-top: 1.2rem;
  border-top: 1px solid var(--site-rule);
  font-size: 0.875rem;
}
.motion-toggle span {
  border: 1px solid currentColor;
  padding: 0.25rem 0.7rem;
  border-radius: 2rem;
}
.print-heading {
  display: none;
}
@media (hover: hover) and (pointer: fine) {
  .nav-contact:hover,
  .primary-action:hover,
  .work-filter:not([aria-pressed='true']):hover,
  .icon-button:hover {
    background: var(--site-black);
    color: var(--site-background);
  }
  .primary-action:hover .action-icon {
    color: var(--site-black);
    background: var(--site-red);
  }
  .folio-sign:hover {
    transform: rotate(45deg);
  }
  .studio-project-link:hover .project-image img,
  .studio-project-link:hover .index-art svg {
    transform: scale(1.04);
  }
  .studio-project-link:hover .studio-project-caption svg {
    transform: translate(3px, -3px);
  }
  .text-link:hover {
    text-decoration-thickness: 2px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  html:not(.no-motion) :is(a, button):is(:hover, :focus-visible) .roll-text-primary {
    transform: translateY(-120%);
  }
  html:not(.no-motion) :is(a, button):is(:hover, :focus-visible) .roll-text-copy {
    transform: translateY(0);
  }
  html:not(.no-motion) main[data-transition] {
    animation: page-in 0.24s var(--site-ease);
  }
  html:not(.no-motion) dialog[open] {
    animation: page-in 0.18s var(--site-ease);
  }
}
@keyframes page-in {
  from {
    transform: translateY(0.5rem);
    opacity: 0.84;
  }
  to {
    transform: none;
    opacity: 1;
  }
}
@media (min-width: 64rem) {
  .studio-feature-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .studio-feature-grid article:nth-child(4n + 1),
  .studio-feature-grid article:nth-child(4n + 4) {
    grid-column: span 7;
  }
  .studio-feature-grid article:nth-child(4n + 2),
  .studio-feature-grid article:nth-child(4n + 3) {
    grid-column: span 5;
    margin-top: clamp(1rem, 5vw, 5rem);
  }
}
@media (max-width: 63.99rem) {
  .folio-hero-composition {
    grid-template-columns: 1fr 25%;
  }
  .folio-title {
    font-size: 14.5vw;
  }
  .folio-disciplines {
    font-size: 0.71rem;
  }
  .folio-payoff {
    font-size: 1.46rem;
  }
  .bio-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }
  .static-logos ul {
    grid-template-columns: repeat(3, 1fr);
  }
  .footer-grid {
    grid-template-columns: 1.3fr 0.8fr 1fr;
  }
}
@media (max-width: 47.99rem) {
  .desktop-nav-links,
  .folio-hero-top .folio-hero-edition {
    display: none;
  }
  .menu-toggle {
    display: inline-flex;
  }
  .folio-hero-top {
    display: flex;
    justify-content: space-between;
    font-size: 0.695rem;
    letter-spacing: 0.01em;
    gap: 0.5rem;
  }
  .folio-hero-composition,
  .page-header,
  .studio-about-grid,
  .studio-project-grid,
  .case-section,
  .folio-disciplines-grid,
  .gallery-grid,
  .form-grid,
  .folio-hero-bottom,
  .folio-career-row {
    grid-template-columns: 1fr;
  }
  .folio-hero-composition {
    gap: 2rem;
    padding-block: 2.4rem 1.65rem;
  }
  .folio-title {
    font-size: 19.1vw;
  }
  .folio-hero-side {
    flex-direction: row;
    align-items: center;
    gap: 1rem;
  }
  .folio-sign {
    width: clamp(4.5rem, 19vw, 7.5rem);
  }
  .folio-disciplines {
    font-size: 0.72rem;
  }
  .folio-hero-bottom {
    gap: 1.15rem;
    padding-top: 1.2rem;
  }
  .folio-hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  }
  .folio-payoff {
    font-size: clamp(1.75rem, 5.4vw, 2.65rem);
  }
  .folio-hero-intro {
    max-width: 46ch;
  }
  .studio-index {
    font-size: 0.7rem;
    grid-template-columns: auto 1fr 1fr;
    gap: 0.8rem;
  }
  .studio-portrait-frame {
    width: min(100%, 26rem);
  }
  .studio-portrait-fallback {
    font-size: 35vw;
  }
  .split-heading {
    align-items: start;
    gap: 1rem;
  }
  .studio-work-end {
    margin-top: 2rem;
  }
  .work-filter {
    padding: 0.75rem 0.8rem;
    gap: 0.5rem;
    font-size: 0.875rem;
  }
  .folio-discipline-card {
    padding-top: 1.4rem;
  }
  .folio-discipline-card .reading-copy {
    margin-block: 0.75rem 1rem;
  }
  .folio-career-row,
  .case-section {
    gap: 0.65rem;
  }
  .static-logos ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .client-window li {
    min-height: 6.25rem;
    padding: 0.65rem;
  }
  .intent-links {
    display: grid;
    gap: 1.2rem;
  }
  .intent-links .site-action {
    justify-content: space-between;
  }
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
  .footer-grid > div:first-child,
  .footer-baseline p {
    grid-column: 1/-1;
  }
  .footer-baseline p {
    width: 100%;
  }
  .footer-baseline {
    gap: 0.8rem;
  }
  .stats-grid {
    gap: 1rem;
  }
  .type-stat {
    font-size: clamp(3.8rem, 13vw, 6rem);
  }
  .stats-grid div {
    justify-content: flex-end;
  }
  .page-header {
    margin-bottom: 2.5rem;
  }
  .studio-case-title,
  .studio-page-title {
    font-size: clamp(2.6rem, 11.8vw, 5.5rem);
  }
  .site-action {
    font-size: 0.935rem;
  }
}
@media (max-width: 23rem) {
  .nav-wordmark {
    font-size: 1.28rem;
  }
  .folio-hero-top,
  .folio-disciplines {
    font-size: 0.655rem;
  }
  .studio-index {
    font-size: 0.65rem;
  }
  .type-display {
    font-size: 2.38rem;
  }
  .folio-hero-actions {
    gap: 0.25rem;
  }
  .folio-hero-actions .primary-action {
    gap: 0.5rem;
    padding-left: 0.8rem;
  }
}
@media (max-height: 30rem) {
  .site-nav {
    position: relative;
  }
  :root {
    scroll-padding-top: 1rem;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
  .folio-sign,
  .studio-project-link .project-image img,
  .index-art svg,
  .studio-project-caption svg,
  .magnetic {
    transform: none !important;
  }
  .roll-text-copy,
  .cursor-ring {
    display: none !important;
  }
}
.no-motion *,
.no-motion *::before,
.no-motion *::after {
  animation: none !important;
  transition: none !important;
  scroll-behavior: auto !important;
}
.no-motion
  :is(
    .folio-sign,
    .studio-project-link .project-image img,
    .index-art svg,
    .studio-project-caption svg,
    .magnetic
  ) {
  transform: none !important;
}
.no-motion :is(.roll-text-copy, .cursor-ring) {
  display: none !important;
}
@media (forced-colors: active) {
  :focus-visible {
    outline-color: Highlight;
  }
  .on-dark,
  .on-accent,
  .nav-contact,
  .primary-action,
  .index-art {
    background: Canvas;
    color: CanvasText;
  }
  .primary-action,
  .nav-contact,
  .work-filter[aria-pressed='true'] {
    border: 2px solid ButtonText;
  }
  [aria-pressed='true'],
  a[aria-current] {
    text-decoration: underline double;
  }
  .folio-sign,
  .hero-period,
  .wordmark-mark,
  .folio-discipline-sign {
    color: CanvasText;
  }
}
@media print {
  @page {
    margin: 16mm;
  }
  .site-nav,
  .skip,
  .site-footer,
  .site-action,
  .cursor-ring,
  .bio-page .page-header,
  .bio-page button,
  dialog {
    display: none !important;
  }
  body,
  .on-dark {
    color: black;
    background: transparent;
    font-size: 10pt;
  }
  .site-container,
  .page-shell,
  .bio-sidebar {
    padding: 0;
  }
  .print-heading {
    display: block;
    margin-bottom: 1rem;
  }
  .print-heading strong {
    font-size: 26pt;
    font-weight: bold;
  }
  .bio-grid {
    display: block;
  }
  .cv-block {
    margin: 1rem 0;
  }
  .cv-block summary {
    padding-block: 0.6rem;
    gap: 0.25rem;
  }
  .cv-block details {
    break-inside: avoid;
  }
  .cv-block details::details-content {
    content-visibility: visible;
    display: block;
  }
  .cv-block summary::after {
    display: none;
  }
  .cv-details {
    padding-bottom: 0.55rem;
  }
  .cv-block .type-project {
    font-size: 13pt;
  }
  .type-section {
    font-size: 17pt;
  }
  .skills li {
    padding: 0.1rem 0.25rem;
    font-size: 9pt;
  }
}

````

## src/js/form-handler.js

Gestisce i dati del modulo di contatto.

````js
export const fields = [
  ['name', 'Name', 150, 'text', 'name'],
  ['email', 'Email', 254, 'email', 'email'],
  ['subject', 'Subject', 180, 'text', 'off'],
  ['message', 'Message', 5000, 'textarea', 'off'],
]
export const empty = { name: '', email: '', subject: '', message: '', website: '' }
export function validate(input) {
  const errors = {},
    values = {}
  for (const [key, label, max] of fields) {
    const v = typeof input[key] === 'string' ? input[key].trim() : ''
    values[key] = v
    if (!v) errors[key] = 'Please fill in this field.'
    else if (v.length > max) errors[key] = label + ' must be ' + max + ' characters or fewer.'
    else if (key !== 'message' && /[\r\n]/.test(v)) errors[key] = 'Use a single line.'
    else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      errors[key] = 'Enter a complete email address, including the domain.'
  }
  return { values, errors }
}
export const draft = (v) => [v.subject, '', v.message, '', v.name, v.email].join('\n')

````

## src/main.jsx

Attiva l’HTML statico e normalizza gli URL storici senza cancellare i collegamenti esistenti.

````jsx
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App, { Boundary } from './App'
import { legacy, lookup } from './utils/routes'
import config from './utils/site'
import './index.css'
const path = location.pathname.slice(config.base.length - 1)
function oldHash(hash) {
  if (!hash.startsWith('#/')) return ''
  const [raw, query = ''] = hash.slice(1).split('?')
  if (raw === '/') return legacy(query) || '/'
  const page = lookup(raw)
  return page.missing ? '/404/' : page.path
}
const redirect = path === '/' && (oldHash(location.hash) || legacy(location.search))
if (redirect)
  history.replaceState(
    null,
    '',
    config.base + redirect.slice(1) + (location.hash.startsWith('#/') ? '' : location.hash),
  )
const root = document.getElementById('root')
const tree = (
  <BrowserRouter basename={config.base}>
    <Boundary>
      <App />
    </Boundary>
  </BrowserRouter>
)
if (!redirect && root.dataset.path === lookup(path).path && root.hasChildNodes()) hydrateRoot(root, tree)
else createRoot(root).render(tree)

````

## src/pages/Bio.jsx

Offre curriculum accessibile, sezioni native espandibili e stampa completa.

````jsx
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Printer } from '@phosphor-icons/react'
import { skillCategories, education, experiences } from '../data/profile'
import { CV_URL, CV_FILE, NAME, EMAIL } from '../utils/site'
import { Heading, Action } from '../components/ui/Actions'
import { useReady } from '../hooks/useReady'
function Entries({ id, items, title }) {
  const parent = useRef(null)
  const [all, setAll] = useState(false)
  const ready = useReady()
  function toggleAll() {
    for (const entry of parent.current.querySelectorAll('details')) entry.open = !all
    setAll(!all)
  }
  return (
    <section className="cv-block" ref={parent}>
      <div className="split-heading">
        <h2 className="type-section">{title}</h2>
        {ready && (
          <button
            type="button"
            onClick={toggleAll}
            className="text-link"
            aria-label={(all ? 'Collapse all' : 'Expand all') + ' — ' + title}
          >
            {all ? 'Collapse all' : 'Expand all'}
          </button>
        )}
      </div>
      {items.map((item, i) => (
        <details
          key={item.title + i}
          open={i === 0}
          onToggle={() => {
            if (parent.current) setAll(!parent.current.querySelector('details:not([open])'))
          }}
        >
          <summary>
            {item.date && <span className="type-meta">{item.date}</span>}
            <span className="type-project">{item.title}</span>
          </summary>
          <div id={id + '-' + i} className="cv-details">
            {item.groups ? (
              item.groups.map((g) => (
                <div key={g.label}>
                  <h3 className="type-meta">{g.label}</h3>
                  <ul className="skills">
                    {g.items.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <>
                <p className="mb-1">{item.sub}</p>
                {item.place && <p className="text-sm">{item.place}</p>}
                <ul className="cv-points">
                  {item.points.map(([k, t]) => (
                    <li key={k}>{t}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </details>
      ))}
    </section>
  )
}
export default function Bio() {
  useEffect(() => {
    let closed = []
    function prepare() {
      closed = Array.from(document.querySelectorAll('.cv-block details:not([open])'))
      closed.forEach((item) => {
        item.open = true
      })
    }
    function restore() {
      closed.forEach((item) => {
        item.open = false
      })
    }
    window.addEventListener('beforeprint', prepare)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', prepare)
      window.removeEventListener('afterprint', restore)
    }
  }, [])
  const ready = useReady()
  return (
    <div className="site-container page-shell bio-page">
      <div className="print-heading">
        <strong>{NAME}</strong>
        <p>Visual Designer{EMAIL && ' · ' + EMAIL}</p>
      </div>
      <Heading label="Profile / Curriculum vitae" title="About me">
        <p>
          I’m Alberto Scalia, a visual designer based in Italy. I work with publishers, brands and design
          teams on print and digital projects.
        </p>
        {CV_URL ? (
          <Action primary href={CV_URL} download={CV_FILE} icon={ArrowDown}>
            Download CV (PDF)
          </Action>
        ) : (
          ready && (
            <Action type="button" primary icon={Printer} onClick={() => window.print()}>
              Print or save CV
            </Action>
          )
        )}
      </Heading>
      <div className="bio-grid">
        <aside className="bio-sidebar on-dark">
          <Entries items={skillCategories} id="skills" title="Skills & tools" />
        </aside>
        <div>
          <Entries items={experiences} id="exp" title="Experience" />
          <Entries items={education} id="edu" title="Education & training" />
          <Action to="/contact/?intent=role" primary>
            Discuss a role
          </Action>
        </div>
      </div>
    </div>
  )
}

````

## src/pages/Contact.jsx

Gestisce campi, tre intenti, stati di errore e consegna, bozza e canali alternativi.

````jsx
import { ArrowUpRight } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import config, { EMAIL, SOCIALS, intents } from '../utils/site'
import { Heading, Action } from '../components/ui/Actions'
import { useReady } from '../hooks/useReady'
import { empty, fields, validate, draft } from '../js/form-handler'
const mode = config.emailjs ? 'send' : EMAIL ? 'mail' : 'draft'
const labels = { send: 'Send message', mail: 'Open email app', draft: 'Prepare draft' }
function Copy({ text, label }) {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied.')
    } catch {
      setStatus('Select the text and copy it manually.')
    }
    timer.current = setTimeout(() => setStatus(''), 5000)
  }
  return (
    <div>
      <button type="button" className="text-link" onClick={copy}>
        {label}
      </button>
      <span className="block text-sm" role="status">
        {status}
      </span>
    </div>
  )
}
export default function Contact() {
  const { search } = useLocation()
  const ready = useReady()
  const intent = ready && intents.find(([value]) => value === new URLSearchParams(search).get('intent'))
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copy, setCopy] = useState('')
  const locked = useRef(false)
  const pending = status === 'sending'
  useEffect(() => {
    if (intent) setForm((f) => (f.subject ? f : { ...f, subject: intent[1] }))
  }, [intent])
  useEffect(() => {
    if (status === 'invalid') document.getElementById(Object.keys(errors)[0])?.focus()
  }, [errors, status])
  function edit(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((old) => ({ ...old, [name]: undefined }))
    setStatus('idle')
    setCopy('')
  }
  async function submit(e) {
    e.preventDefault()
    if (!ready || locked.current) return
    if (form.website) {
      setStatus('error')
      return
    }
    const { values, errors: next } = validate(form)
    setErrors(next)
    if (Object.keys(next).length) {
      setStatus('invalid')
      return
    }
    if (!config.emailjs) {
      setCopy(draft(values))
      setStatus('draft')
      if (EMAIL)
        window.location.href =
          'mailto:' +
          EMAIL +
          '?subject=' +
          encodeURIComponent(values.subject) +
          '&body=' +
          encodeURIComponent(draft(values))
      return
    }
    locked.current = true
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      const [service, template, publicKey] = config.emailjs
      await emailjs.send(
        service,
        template,
        { ...values, current_time: new Date().toISOString() },
        { publicKey },
      )
      setForm(empty)
      setStatus('success')
    } catch {
      setStatus('error')
      setCopy(draft(values))
    } finally {
      locked.current = false
    }
  }
  return (
    <div className="site-container page-shell contact-page">
      <Heading title="Let’s talk" label="Contact / Enquiries">
        <p>
          {intent?.[2] ||
            'Have a project, a collaboration or a design role in mind? Tell me what you need and when you’d like to start.'}
        </p>
      </Heading>
      <div className="contact-grid">
        <aside className="contact-sidebar on-dark">
          <h2 className="type-section">{EMAIL ? 'Direct channels' : 'Elsewhere'}</h2>
          {EMAIL && (
            <>
              <a className="text-link" href={'mailto:' + EMAIL}>
                {EMAIL}
              </a>
              <Copy text={EMAIL} label="Copy email address" />
            </>
          )}
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              className="text-link block"
              target="_blank"
              rel="noopener noreferrer"
              href={s.href}
            >
              {s.name} <ArrowUpRight aria-hidden size={16} className="inline-block" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </aside>
        <section className="contact-form-panel">
          <h2 className="type-section">{mode === 'draft' ? 'Prepare a brief' : 'Write to me'}</h2>
          <p className="reading-copy">
            {mode === 'draft'
              ? 'This preview makes a copyable draft on your device. Nothing is sent.'
              : mode === 'mail'
                ? 'This opens your email app. Review the draft there before sending.'
                : 'EmailJS processes your details to deliver this message. Please leave out sensitive information.'}{' '}
            All fields are required.{' '}
            <Link className="text-link" to="/legal/">
              Privacy &amp; credits
            </Link>
          </p>
          <noscript>Enable JavaScript to use this form.</noscript>
          <form id="contact-form" onSubmit={submit} method="post" noValidate aria-busy={pending}>
            <fieldset disabled={!ready || pending} className="form-grid">
              {fields.map(([id, label, max, type, autoComplete], i) => {
                const Tag = type === 'textarea' ? 'textarea' : 'input'
                return (
                  <div key={id} className={i > 1 ? 'wide' : ''}>
                    <label htmlFor={id}>
                      <span aria-hidden className="type-meta">
                        0{i + 1} /{' '}
                      </span>
                      {label}
                    </label>
                    <Tag
                      className="contact-field"
                      id={id}
                      name={id}
                      required
                      maxLength={max}
                      autoComplete={autoComplete}
                      {...(Tag === 'input' ? { type } : { rows: 6 })}
                      value={form[id]}
                      onChange={edit}
                      aria-invalid={Boolean(errors[id])}
                      aria-describedby={errors[id] ? id + '-error' : undefined}
                    />
                    {errors[id] && (
                      <p className="field-error" id={id + '-error'}>
                        {errors[id]}
                      </p>
                    )}
                  </div>
                )
              })}
              <div hidden>
                <label>
                  Website
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={edit}
                  />
                </label>
              </div>
            </fieldset>
            <Action id="submit-btn" type="submit" primary aria-disabled={pending} disabled={!ready}>
              {pending ? 'Sending…' : labels[mode]}
            </Action>
          </form>
          <p role="status" className="mt-4">
            {status === 'success'
              ? 'Message accepted for delivery. Thank you.'
              : status === 'sending'
                ? 'Sending your message…'
                : status === 'draft'
                  ? 'Draft prepared. No message has been sent.'
                  : ''}
          </p>
          {status === 'invalid' && <p role="alert">Check the marked fields.</p>}
          {status === 'error' && (
            <p role="alert">
              Delivery could not be confirmed. Keep a copy and check your connection before trying again.
            </p>
          )}
          {copy && (
            <div className="draft">
              <label htmlFor="draft">Your draft</label>
              <textarea
                className="contact-field"
                id="draft"
                readOnly
                wrap="soft"
                rows={8}
                value={copy}
              />
              <Copy text={copy} label="Copy draft" />
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

````

## src/pages/Home.jsx

Compone le sei sezioni evitando di duplicare router e gestione dello scroll.

````jsx
import HeroParallax from '../components/HeroParallax'
import StudioAbout from '../components/StudioAbout'
import Work from '../components/Work'
import Manifesto from '../components/Manifesto'
import Stats from '../components/Stats'
import ClientsMarquee from '../components/ClientsMarquee'
export default function Home() {
  return (
    <>
      <HeroParallax />
      <StudioAbout />
      <Work />
      <Manifesto />
      <Stats />
      <ClientsMarquee />
    </>
  )
}

````

## src/pages/Legal.jsx

Rende consultabili informativa, modalità di invio, preferenze e licenze.

````jsx
import { Heading } from '../components/ui/Actions'
import config, { NAME, EMAIL, VAT } from '../utils/site'
import privacy from '../data/privacy.json'
function License({ file, children }) {
  return (
    <a className="text-link" href={config.base + 'generated/' + file}>
      {children}
    </a>
  )
}
export default function Legal() {
  return (
    <article className="site-container page-shell legal-page">
      <Heading title="Privacy & credits" label="Site information">
        <p>
          {NAME} · Visual Designer
          <br />
          P.IVA {VAT}
        </p>
        {EMAIL && (
          <a href={'mailto:' + EMAIL} className="text-link">
            {EMAIL}
          </a>
        )}
      </Heading>
      <section className="case-section">
        <h2 className="type-project">Using this site</h2>
        <div className="reading-copy">
          <p>
            The portfolio code uses no advertising or analytics cookies. It saves the “Reduce motion”
            choice in this browser’s local storage when you turn it on. Turn it off to remove that
            preference. Your operating system setting still applies.
          </p>
          <p>
            The host receives technical request data such as an IP address to serve each page. External
            sites process visits under their own privacy policies when you follow a link.
          </p>
        </div>
      </section>
      <section className="case-section">
        <h2 className="type-project">Contact and privacy</h2>
        <div className="reading-copy">
          <p>
            {config.emailjs
              ? 'On submission, EmailJS receives your name, email, subject, message and submission time for delivery.'
              : EMAIL
                ? 'The form prepares a message in your email app. Sending it uses your email provider.'
                : 'The preview creates a draft in this page only. The site does not send your form data to a recipient.'}{' '}
            Copying text places it on your device clipboard.
          </p>
          {privacy.reviewed && privacy.paragraphs.length ? (
            privacy.paragraphs.map((text, i) => <p key={i}>{text}</p>)
          ) : (
            <p>
              This is a preview. The full privacy notice is pending confirmation of the hosting and
              contact arrangements.
            </p>
          )}
        </div>
      </section>
      <section className="case-section">
        <h2 className="type-project">Design and licences</h2>
        <div className="reading-copy">
          <p>
            Portfolio of Alberto Scalia. Project names, marks and artwork belong to their respective
            rights holders. Collaborators are credited in the project notes. Geometric index graphics
            identify entries and are separate from the original artwork.
          </p>
          <p>
            <License file="inter-license.txt">Inter · SIL Open Font License 1.1</License>
            <br />
            <License file="phosphor-license.txt">Phosphor icons · MIT</License>
            <br />
            <License file="licenses.txt">Software licences</License>
          </p>
        </div>
      </section>
    </article>
  )
}

````

## src/pages/NotFound.jsx

Offre percorsi di ritorno dagli indirizzi errati.

````jsx
import { Link } from 'react-router-dom'
import { Heading, Action } from '../components/ui/Actions'
export default function NotFound() {
  return (
    <section className="site-container page-shell">
      <Heading title="Page not found" label="404">
        <Link to="/" className="text-link">
          Go home
        </Link>
      </Heading>
      <Action primary to="/projects/">
        Browse projects
      </Action>
    </section>
  )
}

````

## src/utils/cn.js

Unisce classi opzionali senza ulteriori dipendenze.

````js
export const cn = (...parts) => parts.filter(Boolean).join(' ')

````

## src/utils/routes.js

Definisce inventario delle URL, alias storici, pagine e filtri consentiti.

````js
import { projects, projectURL, findProject, disciplines } from '../data/projects'
export const pages = [
  [
    '/',
    'Home',
    'Alberto Scalia — Visual Designer',
    'Editorial design, identity, packaging and digital interfaces by Alberto Scalia. Explore selected work and discuss a project, studio collaboration or design role.',
  ],
  [
    '/projects/',
    'Projects',
    'Projects — Alberto Scalia',
    'Explore ten design projects, from bilingual books and festival identities to responsive shops, technical packaging and travel interfaces.',
  ],
  [
    '/bio/',
    'About',
    'About & CV — Alberto Scalia',
    'Explore Alberto Scalia’s editorial, visual and interface design experience, skills, training and printable CV.',
  ],
  [
    '/contact/',
    'Contact',
    'Contact — Alberto Scalia',
    'Prepare a project brief, discuss a studio collaboration or share a job opportunity with visual designer Alberto Scalia.',
  ],
  [
    '/legal/',
    'Privacy & credits',
    'Privacy & credits — Alberto Scalia',
    'How this portfolio handles messages and motion preferences, plus design credits, font licences and image rights.',
  ],
]
  .map(([path, label, title, description]) => ({ path, label, title, description }))
  .concat(
    projects.map((p) => ({
      path: projectURL(p),
      label: p.title,
      title: p.title + ' — Alberto Scalia',
      description: p.subtitle,
      project: p,
    })),
  )
export const missing = {
  path: '/404/',
  label: 'Page not found',
  title: 'Page not found — Alberto Scalia',
  description: 'Return to Alberto Scalia’s project index.',
  missing: true,
}
export function lookup(path) {
  return pages.find((p) => p.path === path.replace(/\/?$/, '/')) || missing
}
export function legacy(search) {
  const query = new URLSearchParams(search)
  if (query.get('view') !== 'projects') return ''
  if (!query.has('project')) return '/projects/'
  const project = findProject(query.get('project'))
  return project ? projectURL(project) : '/404/'
}
export const filterOf = (search) =>
  disciplines.find((d) => d.id === new URLSearchParams(search).get('discipline'))?.id || ''

````

## src/utils/seo.js

Genera metadati e dati strutturati da un’unica origine verificabile.

````js
import config, { NAME, ROLE } from './site'
import { categoryOf } from '../data/projects'
export const absolute = (path) =>
  config.origin ? config.origin + config.base + path.replace(/^\//, '') : ''
export const serialize = (value) =>
  JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
const person = {
  '@type': 'Person',
  name: NAME,
  jobTitle: ROLE,
  ...(config.origin ? { '@id': absolute('/#person'), url: absolute('/bio/') } : {}),
  ...(config.social.length ? { sameAs: config.social.map((s) => s.href) } : {}),
}
const author = config.origin ? { '@id': person['@id'] } : person
export const profilePageLd = () => ({ '@type': 'ProfilePage', mainEntity: author })
export const contactPageLd = () => ({ '@type': 'ContactPage', about: author })
export function graph(page) {
  const site = { '@type': 'WebSite', name: NAME + ' — ' + ROLE, author, inLanguage: 'en' }
  if (config.origin) Object.assign(site, { '@id': absolute('/#website'), url: absolute('/') })
  const kind =
    page.path === '/bio/'
      ? profilePageLd()
      : page.path === '/contact/'
        ? contactPageLd()
        : { '@type': page.path === '/projects/' ? 'CollectionPage' : 'WebPage' }
  const web = { ...kind, name: page.title, description: page.description, inLanguage: 'en' }
  const nodes = [person, site, web]
  if (config.origin) {
    Object.assign(web, { url: absolute(page.path), isPartOf: { '@id': site['@id'] } })
    const crumbs = [['Home', '/']]
    if (page.project) crumbs.push(['Projects', '/projects/'])
    if (page.path !== '/') crumbs.push([page.label, page.path])
    if (crumbs.length > 1)
      nodes.push({
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, path], i) => ({
          '@type': 'ListItem',
          name,
          position: i + 1,
          item: absolute(path),
        })),
      })
  }
  if (page.project) {
    const p = page.project
    web.mainEntity = {
      '@type': 'CreativeWork',
      name: p.title,
      description: p.subtitle,
      creator: author,
      genre: categoryOf(p),
    }
    if (config.origin) web.mainEntity.url = web.url
    if (config.origin && config.media[p.image])
      web.mainEntity.image = absolute('assets/images/' + p.image)
  }
  return { '@context': 'https://schema.org', '@graph': nodes }
}
export function headData(page) {
  const social = config.origin && !page.missing
  const items = [
    ['name', 'description', page.description],
    ['name', 'robots', config.indexable && !page.missing ? 'index,follow' : 'noindex,follow'],
    ['property', 'og:title', page.title],
    ['property', 'og:type', page.project ? 'article' : 'website'],
    ['property', 'og:description', page.description],
    ['property', 'og:site_name', NAME],
    ['name', 'twitter:card', social ? 'summary_large_image' : 'summary'],
    ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description],
  ]
  if (social) {
    const cover = page.project && config.media[page.project.image]
    const image = cover
      ? absolute('assets/images/' + page.project.image)
      : absolute('og-image.png')
    const alt =
      cover?.alt || (page.project?.title && cover?.src && page.project.title) || NAME + ' — ' + ROLE
    items.push(
      ['property', 'og:url', absolute(page.path)],
      ['property', 'og:image', image],
      ['property', 'og:image:alt', alt],
      ['name', 'twitter:image', image],
      ['name', 'twitter:image:alt', alt],
    )
  }
  return {
    title: page.title,
    items,
    canonical: social ? absolute(page.path) : '',
    ld: page.missing ? '' : serialize(graph(page)),
  }
}

````

## src/utils/site.js

Condivide identità, VAT, social, navigazione, CTA e recapiti disponibili.

````js
import config from '../generated.json'
export default config
export const NAME = 'Alberto Scalia'
export const ROLE = 'Visual Designer'
export const VAT = '06122990879'
export const EMAIL = config.email
export const CV_FILE = config.cv
export const CV_URL = CV_FILE ? config.base + CV_FILE : ''
export const ARCHIVE = 'https://www.behance.net/gallery/244847487/Personal-Portfolio-2021-2026'
export const SOCIALS = config.social.length
  ? config.social
  : [{ name: 'Portfolio on Behance', href: ARCHIVE }]
export const LINKS = [
  ['/', 'Home'],
  ['/projects/', 'Projects'],
  ['/bio/', 'About'],
  ['/contact/', 'Contact'],
]
export const intents = [
  ['project', 'Commission a project', 'What are you making, for whom and by when?'],
  [
    'studio',
    'Bring me into a studio',
    'Tell me about your team, the part you need help with and your schedule.',
  ],
  ['role', 'Discuss a role', 'Share the role, the working arrangement and your hiring timeline.'],
]

````

## scripts/export.mjs

Genera documenti HTML, pagina di errore e metadati.

````mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { pages, missing, render, absolute, config } from '../.ssr/render.mjs'
const template = await readFile('.pages-stage/index.html', 'utf8')
function esc(s) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
for (const page of [...pages, missing]) {
  const { html, head } = render(page)
  const tags = [
    `<title>${esc(head.title)}</title>`,
    ...head.items.map(([k, v, c]) => `<meta data-portfolio ${k}="${esc(v)}" content="${esc(c)}">`),
  ]
  if (head.canonical) tags.push(`<link data-portfolio rel="canonical" href="${esc(head.canonical)}">`)
  if (head.ld) tags.push(`<script data-portfolio type="application/ld+json">${head.ld}</script>`)
  const output = template
    .replace('<!--portfolio-head-->', () => tags.join('\n'))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${page.path}">${html}</div>`)
  if (!output.includes('data-path=') || !output.includes('<title>'))
    throw Error('Missing HTML insertion point')
  const folder = '.pages-stage' + page.path
  await mkdir(folder, { recursive: true })
  await writeFile(folder + 'index.html', output)
  if (page.missing) await writeFile('.pages-stage/404.html', output)
}
const publicUrls = pages.map((page) => `  <url><loc>${esc(absolute(page.path))}</loc></url>`)
if (config.origin)
  await writeFile(
    '.pages-stage/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicUrls.join('\n')}
</urlset>
`,
  )
const robots =
  'User-agent: *\nAllow: /\n' + (config.indexable ? 'Sitemap: ' + absolute('/sitemap.xml') + '\n' : '')
await writeFile('.pages-stage/robots.txt', robots)
const headers = {
  'Content-Security-Policy':
    "default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; img-src 'self'; font-src 'self'; connect-src 'self'" +
    (config.emailjs ? ' https://api.emailjs.com' : '') +
    "; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}
await writeFile('.pages-stage/.nojekyll', '')
await writeFile('.ssr/headers.json', JSON.stringify(headers, null, 2))
console.log('Exported', pages.length, 'pages and 404. Indexable:', config.indexable)

````

## scripts/import-assets.mjs

Consente di importare risorse da un altro progetto.

````mjs
import { access, copyFile, mkdir } from 'node:fs/promises'
import { constants, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

const folder = process.argv[2]
if (!folder) throw Error('Indica la cartella del vecchio progetto.')
const source = resolve(folder, 'public')
await access(source)
if (source === resolve('public'))
  throw Error('Scegli una cartella diversa da quella del nuovo progetto.')
const images = 'assets/images/'
await mkdir('public/' + images, { recursive: true })
const series = (name, count) =>
  Array.from({ length: count }, (_, i) => name + (i + 1) + '.webp')
const names = [
  'profile.webp',
  ...series('cover-project', 10),
  ...series('detail', 29),
  ...series('Logo', 13).filter((name) => name !== 'Logo11.webp'),
]
let total = 0
for (const name of [
  'Alberto-Scalia-CV.pdf',
  ...names.map((name) => images + name),
]) {
  const from = join(source, name)
  const to = join('public', name)
  if (!existsSync(from) || existsSync(to)) continue
  await copyFile(from, to, constants.COPYFILE_EXCL)
  total++
}
console.log('Nuovi file copiati:', total)
console.log(
  'Immagini riconosciute:',
  names.filter((n) => existsSync('public/' + images + n)).length,
  '/ 52',
)
console.log('CV disponibile:', existsSync('public/Alberto-Scalia-CV.pdf'))

````

## scripts/import-contact.mjs

Legge solo gli identificativi pubblici dal file allegato e crea un ambiente locale senza sovrascriverlo.

````mjs
import { readFile, writeFile } from 'node:fs/promises'
import { settings } from './settings.mjs'
// Extract public IDs only. Never load or execute user-provided JSX.
const source = process.argv[2]
if (!source) throw Error('Pass the original Contact.jsx as the argument.')
const text = await readFile(source, 'utf8')
const fields = ['VITE_EMAILJS_SERVICE_ID', 'VITE_EMAILJS_TEMPLATE_ID', 'VITE_EMAILJS_PUBLIC_KEY']
const records = fields.map((key) => {
  const part = text.split('import.meta.env.' + key)[1]
  const id = part?.match(/^\s*\?\?\s*['"]([\w-]+)['"]/u)?.[1]
  if (!id) throw Error('Missing public identifier for ' + key)
  return [key, id]
})
settings(Object.fromEntries(records))
await writeFile(
  '.env.production.local',
  records.map(([key, value]) => key + '=' + value).join('\n') + '\n',
  { flag: 'wx', mode: 0o600 },
)
console.log(
  'Public EmailJS settings imported locally. Check the template and allowed origins before use.',
)

````

## scripts/pages.mjs

Verifica la build e conserva il sito precedente prima di sostituire docs.

````mjs
import { access, rename, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { config } from '../.ssr/render.mjs'

const stage = '.pages-stage'
for (const name of [
  'index.html',
  '404.html',
  'projects/index.html',
  '.nojekyll',
  'sitemap.xml',
]) {
  await access(stage + '/' + name)
}
const html = await readFile(stage + '/index.html', 'utf8')
if (!html.includes('src="' + config.base + 'assets/'))
  throw Error('Incorrect public path.')
const previous = existsSync('docs')
const backup = '.pages-backup-' + Date.now()
if (previous) await rename('docs', backup)
try {
  await rename(stage, 'docs')
} catch (error) {
  if (previous) await rename(backup, 'docs')
  throw error
}
console.log('GitHub Pages ready in docs/', config.origin + config.base)
if (previous) console.log('Previous docs preserved locally in', backup)

````

## scripts/prepare.mjs

Genera le varianti responsive, il catalogo e i font locali.

````mjs
import { readFile, writeFile, mkdir, rm, copyFile, access } from 'node:fs/promises'
import { existsSync } from 'node:fs'
const dev = process.argv.includes('--dev')
import sharp from 'sharp'
import { settings } from './settings.mjs'
const config = settings()
if (!config.cv && existsSync('public/Alberto-Scalia-CV.pdf')) config.cv = 'Alberto-Scalia-CV.pdf'
const dir = 'public/generated/'
await rm(dir, { recursive: true, force: true })
await mkdir(dir, { recursive: true })
const font = 'node_modules/@fontsource-variable/inter/'
await copyFile(font + 'files/inter-latin-wght-normal.woff2', dir + 'inter-latin.woff2')
await copyFile(font + 'LICENSE', dir + 'inter-license.txt')
await copyFile('node_modules/@phosphor-icons/react/LICENSE', dir + 'phosphor-license.txt')
const licenseNames = [
  'react',
  'react-dom',
  'react-router',
  'react-router-dom',
  'framer-motion',
  'motion-dom',
  'motion-utils',
  'scheduler',
  '@emailjs/browser',
  'tailwindcss',
  '@phosphor-icons/react',
  '@fontsource-variable/inter',
]
let licenses = ''
for (const pkg of licenseNames) {
  const p = 'node_modules/' + pkg + '/'
  const file = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENSE-MIT'].find((f) => existsSync(p + f))
  if (!file) throw Error('Check license for ' + pkg)
  licenses += pkg + '\n' + (await readFile(p + file, 'utf8')) + '\n\n'
}
await writeFile(dir + 'licenses.txt', licenses)
if (config.cv) await access('public/' + config.cv)
const alt = JSON.parse(await readFile('src/data/alt.json', 'utf8'))
const sequence = (prefix, n) => Array.from({ length: n }, (_, i) => prefix + (i + 1) + '.webp')
const expected = [
  ...sequence('cover-project', 10),
  ...sequence('detail', 29),
  ...sequence('Logo', 13).filter((name) => name !== 'Logo11.webp'),
  'profile.webp',
]
const media = {}
for (const name of expected) {
  const path = 'public/assets/images/' + name
  if (!existsSync(path)) continue
  const image = sharp(path, { limitInputPixels: 80000000 })
  const { width, height, format, orientation } = await image.metadata()
  if (format !== 'webp' || !width || !height || orientation > 1)
    throw Error('Supply an oriented WebP for ' + name)
  if (dev) {
    media[name] = { src: config.base + 'assets/images/' + name, width, height, alt: alt[name] || '' }
    continue
  }
  const old = 'docs/assets/images/' + name
  const reuse = existsSync(old) && (await readFile(old)).equals(await readFile(path))
  const widths = [400, 800, 1280, 1920].filter((w) => w < width)
  widths.push(Math.min(width, 2048))
  const webp = [],
    avif = []
  for (const w of widths) {
    const filename = name.slice(0, -5) + '-' + w
    const url = config.base + 'generated/' + filename
    if (reuse && ['webp', 'avif'].every((ext) => existsSync('docs/generated/' + filename + '.' + ext))) {
      for (const ext of ['webp', 'avif'])
        await copyFile('docs/generated/' + filename + '.' + ext, dir + filename + '.' + ext)
    } else {
      await image
        .clone()
        .resize({ width: w })
        .webp({ quality: 86 })
        .toFile(dir + filename + '.webp')
      await image
        .clone()
        .resize({ width: w })
        .avif({ quality: 62, effort: 2 })
        .toFile(dir + filename + '.avif')
    }
    webp.push(url + '.webp ' + w + 'w')
    avif.push(url + '.avif ' + w + 'w')
  }
  media[name] = {
    src: config.base + 'assets/images/' + name,
    width,
    height,
    webp: webp.join(', '),
    avif: avif.join(', '),
    alt: typeof alt[name] === 'string' ? alt[name].trim() : '',
  }
}
await writeFile(
  dir + 'site.webmanifest',
  JSON.stringify(
    {
      name: 'Alberto Scalia — Visual Designer',
      short_name: 'Alberto Scalia',
      lang: 'en',
      start_url: config.base,
      scope: config.base,
      display: 'browser',
      background_color: '#F5F5F5',
      theme_color: '#F5F5F5',
      icons: [{ src: config.base + 'sign.svg', sizes: 'any', type: 'image/svg+xml' }],
    },
    null,
    2,
  ),
)
await writeFile(
  'src/generated.json',
  JSON.stringify({ ...config, year: new Date().getUTCFullYear(), media }, null, 2),
)
console.log('Assets ready:', Object.keys(media).length, 'of', expected.length)

````

## scripts/release.mjs

Controlla configurazioni, informativa e alternative testuali prima del rilascio.

````mjs
import { readFile } from 'node:fs/promises'
const read = async (f) => JSON.parse(await readFile(f, 'utf8'))
const config = await read('src/generated.json')
const privacy = await read('src/data/privacy.json')
const required = []
if (!config.origin || !config.indexable)
  required.push('Set VITE_SITE_URL and enable VITE_INDEXABLE for this public release.')
if (!config.emailjs && !config.email) required.push('Set a direct email or configure EmailJS.')
if (!privacy.reviewed || !privacy.paragraphs.some((p) => typeof p === 'string' && p.trim()))
  required.push('Provide and review the privacy notice in src/data/privacy.json.')
for (const [name, asset] of Object.entries(config.media)) {
  if (/^(cover-project|detail)/.test(name) && !asset.alt)
    required.push('Provide contextual alt text for ' + name)
}
if (required.length) {
  console.error(required.join('\n'))
  process.exitCode = 1
} else console.log('Configuration checks passed. Complete manual QA before deployment.')

````

## scripts/settings.mjs

Convalida parametri pubblici, origine, percorso, file e configurazione del canale email.

````mjs
import { loadEnv } from 'vite'
export function settings(env = loadEnv('production', process.cwd(), '')) {
  const base = env.VITE_BASE_PATH?.trim() || '/portfolio/'
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))
    throw Error('VITE_BASE_PATH must start and end with / and contain only safe segments.')
  const checkUrl = (s, origin = false) => {
    if (!s) return ''
    const u = new URL(s)
    if (u.protocol !== 'https:' || u.username || u.password || (origin && u.href !== u.origin + '/'))
      throw Error('Use HTTPS and specify the base path separately.')
    return origin ? u.origin : u.href
  }
  const origin = checkUrl(env.VITE_SITE_URL?.trim() || 'https://albertoscalia.github.io', true)
  const indexable = (env.VITE_INDEXABLE || 'true') === 'true'
  if (indexable && !origin) throw Error('Indexing needs VITE_SITE_URL.')
  const email = (env.VITE_EMAIL ?? 'albscalia@gmail.com').trim()
  if (email && !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email))
    throw Error('Invalid public email address.')
  const emailjs = ['SERVICE_ID', 'TEMPLATE_ID', 'PUBLIC_KEY'].map(
    (k) => env['VITE_EMAILJS_' + k]?.trim() || '',
  )
  if (emailjs.some(Boolean) && !emailjs.every((v) => /^[\w-]{1,128}$/.test(v)))
    throw Error('Provide all three EmailJS public parameters or leave them blank.')
  const cv = env.CV_FILE || ''
  if (cv && !/^[a-zA-Z0-9_-]+\.pdf$/.test(cv)) throw Error('CV_FILE must be a plain PDF filename.')
  const profiles = {
    LinkedIn: 'https://www.linkedin.com/in/alberto-scalia/',
    Behance: 'https://www.behance.net/albescalia',
    GitHub: 'https://github.com/AlbertoScalia',
  }
  const social = ['LinkedIn', 'Behance', 'GitHub']
    .map((name) => ({ name, href: checkUrl(env['VITE_' + name.toUpperCase()] ?? profiles[name]) }))
    .filter((s) => s.href)
  return { base, origin, indexable, email, cv, social, emailjs: emailjs[0] ? emailjs : null }
}

````

## tests/browser.mjs

Prova layout, tastiera, navigazione, errori, stati, consenso al movimento e controlli axe.

````mjs
import { chromium, firefox, webkit } from 'playwright'
import { strict as assert } from 'node:assert'
import { pages, config } from '../.ssr/render.mjs'
import { server } from './server.mjs'
const { app, base } = await server()
const engines = { chromium, firefox, webkit }
const run = async (name) => {
  const engine = engines[name]
  const browser = await engine.launch({
    executablePath: process.env[name.toUpperCase() + '_PATH'] || undefined,
  })
  const errors = []
  const violations = []
  try {
    console.log(name, browser.version())
    const pg = await browser.newPage()
    pg.setDefaultTimeout(7500)
    pg.on('pageerror', (e) => errors.push(pg.url() + ' ' + e.message))
    pg.on('console', (m) => {
      if (m.type() === 'error' && !/404|400|503/.test(m.text())) errors.push(m.text().slice(0, 200))
    })
    pg.on('request', (req) => {
      if (!req.url().startsWith(base) && !req.url().startsWith('https://api.emailjs.com/'))
        errors.push(req.url())
    })
    let sendCount = 0
    await pg.route('https://api.emailjs.com/**', (route) => {
      const method = route.request().method()
      if (method === 'POST') sendCount++
      return route.fulfill({
        status: method === 'POST' && sendCount === 1 ? 503 : 200,
        body: 'OK',
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
        },
      })
    })
    async function go(path = '') {
      const res = await pg.goto(base + path)
      assert.equal(res.status(), 200)
      await pg.waitForSelector('.motion-toggle', { state: 'attached' })
      await pg.evaluate(() => document.fonts.ready)
    }
    async function axe(label) {
      if (name !== 'chromium') return
      const items = await pg.evaluate(async () => {
        const report = await window.axe.run({
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        })
        return report.violations.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.target)])
      })
      if (items.length) violations.push([label, items])
    }
    if (name === 'chromium') await pg.addInitScript({ path: 'node_modules/axe-core/axe.min.js' })
    const widths = [320, 390, 768, 1024, 1440, 2560]
    for (const p of pages) {
      await go(p.path.slice(1))
      assert.equal(await pg.title(), p.title)
      assert.equal(await pg.locator('h1').count(), 1)
      for (const width of widths) {
        await pg.setViewportSize({ width, height: 860 })
        const info = await pg.evaluate(() => [
          document.documentElement.scrollWidth,
          document.fonts.check('16px Inter'),
          document.querySelector('h1').getBoundingClientRect().right,
        ])
        if (info[0] > width + 1 || !info[1] || info[2] > width + 1) errors.push([p.path, width, info])
      }
      await pg.setViewportSize({ width: 1280, height: 840 })
      await axe(p.path)
    }
    console.log(name, '15 routes × 6 widths', JSON.stringify({ errors, violations }).slice(0, 1250))
    await pg.setViewportSize({ width: 390, height: 844 })
    await go()
    await pg.keyboard.press('Tab')
    assert.equal(await pg.evaluate(() => document.activeElement.className), 'skip')
    await pg.keyboard.press('Enter')
    await pg.waitForSelector('#main:focus')
    await pg.locator('.menu-toggle').click()
    await pg.waitForSelector('#mobile-menu[open]')
    await pg.keyboard.press('Shift+Tab')
    assert.equal(await pg.evaluate(() => document.activeElement.className), 'nav-contact')
    await pg.keyboard.press('Tab')
    assert.equal(await pg.evaluate(() => document.activeElement.className), 'icon-button')
    await axe('open drawer')
    await pg.keyboard.press('Escape')
    await pg.waitForSelector('.menu-toggle:focus')
    await pg.locator('.menu-toggle').click()
    await pg.locator('#mobile-menu .nav-link').first().click()
    await pg.waitForSelector('#main:focus')
    await pg.locator('.work-filter').nth(2).click()
    await pg.waitForFunction(() => document.querySelectorAll('.studio-project-card').length === 4)
    await pg.locator('#card-forward-magazine').click()
    await pg.waitForSelector('.studio-case')
    await pg.goBack()
    await pg.waitForSelector('#card-forward-magazine:focus')
    assert.equal(await pg.locator('.studio-project-card').count(), 4)
    await go('#/bio')
    await pg.waitForSelector('.bio-grid')
    await go('#/contact')
    await pg.waitForSelector('#contact-form')
    await go('#/?view=projects&project=glacier')
    await pg.waitForSelector('.studio-case')
    await go('?view=projects&project=glacier')
    assert.ok(pg.url().endsWith('/projects/glacier/'))
    await go('bio/')
    await pg.locator('.cv-block button').first().click()
    await pg.waitForFunction(() => document.querySelectorAll('.bio-sidebar details[open]').length === 5)
    await pg.locator('.cv-block button').first().click()
    await pg.waitForFunction(() => document.querySelectorAll('.bio-sidebar details[open]').length === 0)
    await pg.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
    assert.equal(await pg.locator('details[open]').count(), 16)
    await pg.evaluate(() => window.dispatchEvent(new Event('afterprint')))
    await go('contact/?intent=studio')
    await pg.waitForFunction(() => document.getElementById('subject').value.length > 0)
    const submit = pg.locator('form button')
    await submit.click()
    await pg.waitForSelector('#name:focus')
    assert.equal(await pg.locator('[aria-invalid=true]').count(), 3)
    await pg.locator('#name').fill('Test')
    await pg.locator('#email').fill('qa@example.invalid')
    await pg.locator('#message').fill('Offline test')
    if (!config.email || config.emailjs) {
      await submit.click()
      await pg.waitForSelector('#draft')
      assert.match(await pg.locator('#draft').inputValue(), /Offline test/)
      if (config.emailjs) {
        await submit.click()
        await pg.waitForFunction(() => document.body.innerText.includes('accepted for delivery'))
        assert.equal(sendCount, 2)
      } else assert.equal(sendCount, 0)
    }
    await pg.locator('.motion-toggle').click()
    await go()
    await pg.waitForSelector('html.no-motion')
    await pg.locator('.motion-toggle').click()
    await pg.emulateMedia({ reducedMotion: 'reduce' })
    await pg.waitForFunction(() => !document.querySelector('.clients-section button'))
    await pg.locator('.folio-hero-actions .primary-action').click()
    await pg.waitForSelector('#work:focus')
    if (config.media['detail1.webp']) {
      await go('projects/isola-bio/')
      await pg.locator('.gallery-grid a').first().click()
      await pg.waitForSelector('#gallery-dialog[open]')
      await axe('lightbox')
      await pg.keyboard.press('ArrowRight')
      if (config.media['detail2.webp'])
        await pg.waitForFunction(() =>
          document.querySelector('.gallery-controls p').textContent.startsWith('2'),
        )
      await pg.keyboard.press('Escape')
      await pg.waitForSelector('.gallery-grid a:focus')
    }
    assert.equal((await pg.goto(base + 'not-a-page/')).status(), 404)
    await pg.waitForSelector('h1')
    assert.equal(await pg.locator('meta[name=robots]').getAttribute('content'), 'noindex,follow')
    const plain = await browser.newPage({ javaScriptEnabled: false })
    await plain.goto(base + 'projects/')
    assert.equal(await plain.locator('.studio-project-card').count(), 10)
    assert.deepEqual(errors, [])
    assert.deepEqual(violations, [])
    console.log(
      name,
      'PASS: navigation, keyboard, filter, legacy URL, bio, contact, reduced motion, 404, HTML without JS.',
    )
  } finally {
    await browser.close()
  }
}
try {
  for (const name of (process.env.BROWSERS || 'chromium').split(',')) await run(name)
} finally {
  app.close()
}

````

## tests/configured.mjs

Esegue il collaudo separato con cinque immagini sintetiche e richieste simulate.

````mjs
import { mkdtemp, cp, rm, writeFile, mkdir, symlink } from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
// A separate temporary site, reserved test origin and intercepted requests only.
const cwd = await mkdtemp(path.resolve('.qa-'))
try {
  await symlink(path.resolve('node_modules'), path.join(cwd, 'node_modules'), 'junction')
  for (const name of [
    'src',
    'public/sign.svg', 'public/og-image.png',
    'scripts',
    'tests',
    'package.json',
    'index.html',
    'tailwind.config.js',
    'postcss.config.js',
    'vite.config.js',
  ])
    await cp(name, path.join(cwd, name), { recursive: true })
  const media = path.join(cwd, 'public/assets/images')
  await mkdir(media, { recursive: true })
  const alt = {}
  for (const file of [
    'cover-project1.webp',
    'detail1.webp',
    'detail2.webp',
    'Logo1.webp',
    'profile.webp',
  ]) {
    await sharp({ create: { width: 520, height: 310, channels: 3, background: '#F54B32' } })
      .webp()
      .toFile(path.join(media, file))
    alt[file] = 'Geometric test fixture'
  }
  await writeFile(path.join(cwd, 'src/data/alt.json'), JSON.stringify(alt))
  const env = {
    ...process.env,
    VITE_SITE_URL: 'https://example.invalid',
    VITE_BASE_PATH: '/qa/',
    VITE_INDEXABLE: 'true',
    VITE_EMAILJS_SERVICE_ID: 'test_service',
    VITE_EMAILJS_TEMPLATE_ID: 'test_template',
    VITE_EMAILJS_PUBLIC_KEY: 'test_key',
    VITE_EMAIL: '',
    CV_FILE: '',
  }
  for (const args of [['run', 'build'], ['test'], ['run', 'test:browser']])
    execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
      cwd,
      env,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
} finally {
  await rm(cwd, { recursive: true, force: true })
}

````

## tests/server.mjs

Serve localmente gli HTML con header di sicurezza, tipi corretti e stato 404.

````mjs
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { config } from '../.ssr/render.mjs'
const headers = JSON.parse(await readFile('.ssr/headers.json'))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
}
export async function server() {
  const app = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1')
      if (!url.pathname.startsWith(config.base)) throw Error()
      const path = url.pathname.slice(config.base.length)
      if (!/^[a-zA-Z0-9._/-]*$/.test(path) || path.includes('..')) throw Error()
      const file = path + (url.pathname.endsWith('/') ? 'index.html' : '')
      const data = await readFile('docs/' + file)
      res
        .writeHead(200, {
          ...headers,
          'Cache-Control': /-[\w-]{8}\.(js|css)$/.test(file)
            ? 'public, max-age=31536000, immutable'
            : 'public, max-age=0, must-revalidate',
          'Content-Type': types[extname(file)] || 'application/octet-stream',
        })
        .end(data)
    } catch {
      res
        .writeHead(404, { ...headers, 'Content-Type': types['.html'] })
        .end(await readFile('docs/404.html'))
    }
  })
  await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve))
  return { app, base: 'http://127.0.0.1:' + app.address().port + config.base }
}

````

## tests/static.test.mjs

Controlla struttura, link, slug, canonical, indicizzazione e validazione.

````mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { pages, config, absolute } from '../.ssr/render.mjs'
import { settings } from '../scripts/settings.mjs'
import { validate } from '../src/js/form-handler.js'
const read = (path) => readFileSync('docs/' + path, 'utf8')
test('Page count and unique path, title and description', () => {
  assert.equal(pages.length, 15)
  for (const key of ['path', 'title', 'description'])
    assert.equal(new Set(pages.map((p) => p[key])).size, pages.length)
})
for (const p of pages)
  test('Static document ' + p.path, () => {
    const text = read(p.path.slice(1) + 'index.html')
    for (const tag of ['h1', 'main', 'title'])
      assert.equal(text.match(new RegExp('<' + tag + '[ >]', 'g'))?.length, 1)
    const ids = Array.from(text.matchAll(/ id="([^"]+)"/g), (m) => m[1])
    assert.equal(ids.length, new Set(ids).size)
    assert.ok(ids.includes('main'))
    assert.equal(text.includes('rel="canonical"'), !!config.origin)
    if (config.origin) assert.ok(text.includes(absolute(p.path)))
    const json = JSON.parse(text.match(/<script [^>]+application\/ld\+json[^>]*>(.*?)<\/script>/)[1])
    assert.ok(json['@graph'].some((n) => n['@type'] === 'Person'))
    if (p.project) assert.ok(json['@graph'].some((n) => n.mainEntity?.['@type'] === 'CreativeWork'))
    for (const [tag] of text.matchAll(/<a [^>]+>/g)) {
      if (tag.includes('target="_blank"')) assert.match(tag, /rel="noopener noreferrer"/)
      const href = tag.match(/href="([^"]+)"/)?.[1]
      assert.ok(href)
      if (/^(https:|mailto:|#)/.test(href)) continue
      assert.ok(href.startsWith(config.base), href)
      const path = href.split(/[?#]/)[0].slice(config.base.length)
      assert.ok(existsSync('docs/' + path + (path.endsWith('/') || !path ? 'index.html' : '')), href)
    }
  })
test('Indexing and sitemap reflect configuration', () => {
  assert.equal(existsSync('docs/sitemap.xml'), !!config.origin)
  if (config.origin) assert.equal(read('sitemap.xml').match(/<loc>/g).length, pages.length)
  assert.equal(read('robots.txt').includes('Sitemap:'), config.indexable)
  assert.match(read('404.html'), /noindex,follow/)
  assert.ok(existsSync('docs/.nojekyll'))
})
test('Configuration rejects unsafe values and partial services', () => {
  for (const bad of [
    { VITE_SITE_URL: 'javascript:void(0)' },
    { VITE_BASE_PATH: '/../' },
    { VITE_EMAILJS_PUBLIC_KEY: 'one' },
    { VITE_EMAIL: 'bad' },
    { VITE_SITE_URL: 'http://example.invalid' },
    { CV_FILE: '../a.pdf' },
  ])
    assert.throws(() => settings(bad))
})
test('Validation, trimming and length', () => {
  const valid = { email: 'name@example.invalid', subject: 'hello', message: 'Hi', name: ' Pat ' }
  assert.deepEqual(validate(valid).errors, {})
  assert.equal(validate(valid).values.name, 'Pat')
  assert.equal(Object.keys(validate({}).errors).length, 4)
  for (const [key, value] of Object.entries({
    email: 'wrong',
    message: 'x'.repeat(5001),
    subject: 'header\ninjection',
    name: ' ',
  }))
    assert.ok(validate({ ...valid, [key]: value }).errors[key])
})

````

