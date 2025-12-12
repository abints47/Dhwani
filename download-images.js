import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const products = [
    { id: 1, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1742&auto=format&fit=crop' },
    { id: 2, image: 'https://images.unsplash.com/photo-1551028919-ac66c5f8b63b?q=80&w=1888&auto=format&fit=crop' },
    { id: 4, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1887&auto=format&fit=crop' },
    { id: 8, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1887&auto=format&fit=crop' },
    { id: 5, image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4faae?q=80&w=1925&auto=format&fit=crop' },
    { id: 6, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop' },
    { id: 3, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop' },
    { id: 7, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=2005&auto=format&fit=crop' },
    { id: 9, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=2000&auto=format&fit=crop' },
    { id: 10, image: 'https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?q=80&w=1868&auto=format&fit=crop' },
    { id: 11, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop' },
    { id: 12, image: 'https://images.unsplash.com/photo-1582142839970-2b9e04b60f65?q=80&w=1943&auto=format&fit=crop' },
    { id: 13, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop' },
    { id: 14, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1908&auto=format&fit=crop' },
    { id: 15, image: 'https://images.unsplash.com/photo-1511402430360-1685fc13c910?q=80&w=1740&auto=format&fit=crop' },
    { id: 16, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1862&auto=format&fit=crop' },
    { id: 17, image: 'https://images.unsplash.com/photo-1550614000-4b9519e09206?q=80&w=1690&auto=format&fit=crop' },
    { id: 18, image: 'https://images.unsplash.com/photo-1552874869-5c39ec5316dc?q=80&w=1887&auto=format&fit=crop' },
    { id: 19, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1887&auto=format&fit=crop' },
    { id: 20, image: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?q=80&w=1953&auto=format&fit=crop' },
    { id: 21, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1964&auto=format&fit=crop' },
    { id: 22, image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=1969&auto=format&fit=crop' },
    { id: 23, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop' },
    { id: 24, image: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=1872&auto=format&fit=crop' },
    { id: 25, image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1887&auto=format&fit=crop' },
    { id: 26, image: 'https://images.unsplash.com/photo-1624429637774-453713f08c3e?q=80&w=1887&auto=format&fit=crop' },
    { id: 27, image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=1887&auto=format&fit=crop' },
    { id: 28, image: 'https://images.unsplash.com/photo-1542272617-08f086303294?q=80&w=1887&auto=format&fit=crop' },
    { id: 29, image: 'https://images.unsplash.com/photo-1545625078-43d84f88e6be?q=80&w=1887&auto=format&fit=crop' },
    { id: 30, image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?q=80&w=1887&auto=format&fit=crop' },
    { id: 31, image: 'https://images.unsplash.com/photo-1506619216599-9d9300315431?q=80&w=1928&auto=format&fit=crop' },
    { id: 32, image: 'https://images.unsplash.com/photo-1548624143-cab979261fc9?q=80&w=1887&auto=format&fit=crop' },
    { id: 33, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1887&auto=format&fit=crop' },
    { id: 34, image: 'https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=1887&auto=format&fit=crop' },
];

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode === 200) {
                res.pipe(fs.createWriteStream(filepath))
                    .on('error', reject)
                    .once('close', () => resolve(filepath));
            } else {
                res.resume();
                reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
            }
        });
    });
};

const __dirname = path.resolve();
const outputDir = path.join(__dirname, 'src', 'assets', 'products');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

async function downloadAll() {
    console.log('Starting download...');
    for (const product of products) {
        const filepath = path.join(outputDir, `${product.id}.jpg`);
        try {
            await downloadImage(product.image, filepath);
            console.log(`Downloaded: ${product.id}.jpg`);
        } catch (error) {
            console.error(`Error downloading ${product.id}.jpg:`, error.message);
        }
    }
    console.log('All downloads completed.');
}

downloadAll();
