// import { fileURLToPath, URL } from 'node:url';
//
// import { defineConfig } from 'vite';
// import plugin from '@vitejs/plugin-react';
// import fs from 'fs';
// import path from 'path';
// import child_process from 'child_process';
// import { env } from 'process';
//
// const baseFolder =
//     env.APPDATA !== undefined && env.APPDATA !== ''
//         ? `${env.APPDATA}/ASP.NET/https`
//         : `${env.HOME}/.aspnet/https`;
//
// const certificateName = "inks_showtime.client";
// const certFilePath = path.join(baseFolder, `${certificateName}.pem`);
// const keyFilePath = path.join(baseFolder, `${certificateName}.key`);
//
// if (!fs.existsSync(baseFolder)) {
//     fs.mkdirSync(baseFolder, { recursive: true });
// }
//
// if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
//     if (0 !== child_process.spawnSync('dotnet', [
//         'dev-certs',
//         'https',
//         '--export-path',
//         certFilePath,
//         '--format',
//         'Pem',
//         '--no-password',
//     ], { stdio: 'inherit', }).status) {
//         throw new Error("Could not create certificate.");
//     }
// }
//
// const target = env.ASPNETCORE_HTTPS_PORT ? `https://localhost:${env.ASPNETCORE_HTTPS_PORT}` :
//     env.ASPNETCORE_URLS ? env.ASPNETCORE_URLS.split(';')[0] : 'https://localhost:7107';
//
// // https://vitejs.dev/config/
// export default defineConfig({
//     plugins: [plugin()],
//     resolve: {
//         alias: {
//             '@': fileURLToPath(new URL('./src', import.meta.url))
//         }
//     },
//     server: {
//         proxy: {
//             '^/weatherforecast': {
//                 target,
//                 secure: false
//             }
//         },
//         port: parseInt(env.DEV_SERVER_PORT || '61636'),
//         https: {
//             key: fs.readFileSync(keyFilePath),
//             cert: fs.readFileSync(certFilePath),
//         }
//     }
// })

import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import child_process from 'node:child_process';
import { env } from 'node:process';

// ASP.NET Core backend URL
const target = env.ASPNETCORE_HTTPS_PORT
    ? `https://localhost:${env.ASPNETCORE_HTTPS_PORT}`
    : env.ASPNETCORE_URLS
        ? env.ASPNETCORE_URLS.split(';')[0]
        : 'https://localhost:7107';

// Configure HTTPS only for local development.
// Azure production builds do not need local development certificates.
function getHttpsConfig() {
    if (env.NODE_ENV === 'production') {
        return undefined;
    }

    const baseFolder =
        env.APPDATA
            ? path.join(env.APPDATA, 'ASP.NET', 'https')
            : path.join(env.HOME || '', '.aspnet', 'https');

    const certificateName = 'inks_showtime.client';

    const certFilePath = path.join(
        baseFolder,
        `${certificateName}.pem`
    );

    const keyFilePath = path.join(
        baseFolder,
        `${certificateName}.key`
    );

    if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
        fs.mkdirSync(baseFolder, { recursive: true });

        const result = child_process.spawnSync(
            'dotnet',
            [
                'dev-certs',
                'https',
                '--export-path',
                certFilePath,
                '--format',
                'Pem',
                '--no-password'
            ],
            { stdio: 'inherit' }
        );

        if (result.status !== 0) {
            throw new Error('Could not create HTTPS development certificate.');
        }
    }

    return {
        key: fs.readFileSync(keyFilePath),
        cert: fs.readFileSync(certFilePath)
    };
}

export default defineConfig(({ command }) => {
    const isDevelopment = command === 'serve';

    return {
        plugins: [plugin()],

        resolve: {
            alias: {
                '@': fileURLToPath(
                    new URL('./src', import.meta.url)
                )
            }
        },

        server: {
            ...(isDevelopment && {
                proxy: {
                    '^/inks-showtime': {
                        target,
                        secure: false
                    }
                },

                port: parseInt(env.DEV_SERVER_PORT || '61636', 10),

                https: getHttpsConfig()
            })
        }
    };
});

