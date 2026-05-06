const partsData = {
    cpu: [
        { id: 'i9-14900k', name: 'Intel Core i9-14900K', socket: 'LGA1700', tdp: 125, power: 253, price: 589 },
        { id: 'i7-14700k', name: 'Intel Core i7-14700K', socket: 'LGA1700', tdp: 125, power: 253, price: 399 },
        { id: 'i5-14600k', name: 'Intel Core i5-14600K', socket: 'LGA1700', tdp: 125, power: 181, price: 299 },
        { id: 'i9-13900k', name: 'Intel Core i9-13900K', socket: 'LGA1700', tdp: 125, power: 253, price: 549 },
        { id: 'i7-13700k', name: 'Intel Core i7-13700K', socket: 'LGA1700', tdp: 125, power: 253, price: 349 },
        { id: 'i5-13600k', name: 'Intel Core i5-13600K', socket: 'LGA1700', tdp: 125, power: 181, price: 249 },
        { id: 'r9-7950x', name: 'AMD Ryzen 9 7950X', socket: 'AM5', tdp: 170, power: 230, price: 699 },
        { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', socket: 'AM5', tdp: 120, power: 162, price: 449 },
        { id: 'r7-7700x', name: 'AMD Ryzen 7 7700X', socket: 'AM5', tdp: 105, power: 142, price: 349 },
        { id: 'r5-7600x', name: 'AMD Ryzen 5 7600X', socket: 'AM5', tdp: 105, power: 142, price: 249 },
        { id: 'r9-5950x', name: 'AMD Ryzen 9 5950X', socket: 'AM4', tdp: 105, power: 142, price: 549 },
        { id: 'r7-5800x3d', name: 'AMD Ryzen 7 5800X3D', socket: 'AM4', tdp: 105, power: 142, price: 349 },
        { id: 'r5-5600x', name: 'AMD Ryzen 5 5600X', socket: 'AM4', tdp: 65, power: 88, price: 199 }
    ],
    motherboard: [
        { id: 'z790', name: 'ASUS ROG Maximus Z790 Hero', socket: 'LGA1700', ramType: 'DDR5', formFactor: 'ATX', maxTdp: 300, price: 629 },
        { id: 'z790-a', name: 'MSI MAG Z790 TOMAHAWK', socket: 'LGA1700', ramType: 'DDR5', formFactor: 'ATX', maxTdp: 280, price: 289 },
        { id: 'b760', name: 'Gigabyte B760 AORUS ELITE', socket: 'LGA1700', ramType: 'DDR4', formFactor: 'ATX', maxTdp: 250, price: 189 },
        { id: 'x670e', name: 'ASUS ROG Crosshair X670E Hero', socket: 'AM5', ramType: 'DDR5', formFactor: 'ATX', maxTdp: 300, price: 699 },
        { id: 'b650', name: 'MSI MAG B650 TOMAHAWK', socket: 'AM5', ramType: 'DDR5', formFactor: 'ATX', maxTdp: 250, price: 219 },
        { id: 'a620', name: 'ASRock A620M-HDV', socket: 'AM5', ramType: 'DDR5', formFactor: 'Micro-ATX', maxTdp: 200, price: 99 },
        { id: 'x570', name: 'ASUS TUF Gaming X570-Plus', socket: 'AM4', ramType: 'DDR4', formFactor: 'ATX', maxTdp: 250, price: 179 },
        { id: 'b550', name: 'MSI MAG B550 TOMAHAWK', socket: 'AM4', ramType: 'DDR4', formFactor: 'ATX', maxTdp: 240, price: 169 },
        { id: 'a520', name: 'Gigabyte A520M DS3H', socket: 'AM4', ramType: 'DDR4', formFactor: 'Micro-ATX', maxTdp: 180, price: 79 }
    ],
    ram: [
        { id: 'ddr5-6000-16', name: 'Corsair Vengeance DDR5-6000 16GB', type: 'DDR5', speed: 6000, size: 16, price: 89 },
        { id: 'ddr5-6000-32', name: 'Corsair Vengeance DDR5-6000 32GB', type: 'DDR5', speed: 6000, size: 32, price: 159 },
        { id: 'ddr5-5600-32', name: 'G.Skill Ripjaws DDR5-5600 32GB', type: 'DDR5', speed: 5600, size: 32, price: 139 },
        { id: 'ddr5-5200-16', name: 'Kingston Fury DDR5-5200 16GB', type: 'DDR5', speed: 5200, size: 16, price: 69 },
        { id: 'ddr4-3600-16', name: 'Corsair Vengeance DDR4-3600 16GB', type: 'DDR4', speed: 3600, size: 16, price: 59 },
        { id: 'ddr4-3600-32', name: 'G.Skill Trident Z DDR4-3600 32GB', type: 'DDR4', speed: 3600, size: 32, price: 109 },
        { id: 'ddr4-3200-16', name: 'Kingston HyperX DDR4-3200 16GB', type: 'DDR4', speed: 3200, size: 16, price: 49 },
        { id: 'ddr4-3200-32', name: 'Corsair Vengeance DDR4-3200 32GB', type: 'DDR4', speed: 3200, size: 32, price: 89 }
    ],
    gpu: [
        { id: 'rtx4090', name: 'NVIDIA RTX 4090 24GB', power: 450, length: 304, price: 1599 },
        { id: 'rtx4080', name: 'NVIDIA RTX 4080 16GB', power: 320, length: 285, price: 1199 },
        { id: 'rtx4070ti', name: 'NVIDIA RTX 4070 Ti 12GB', power: 285, length: 268, price: 799 },
        { id: 'rtx4070', name: 'NVIDIA RTX 4070 12GB', power: 200, length: 244, price: 599 },
        { id: 'rtx4060ti', name: 'NVIDIA RTX 4060 Ti 8GB', power: 160, length: 235, price: 399 },
        { id: 'rx7900xtx', name: 'AMD Radeon RX 7900 XTX 24GB', power: 355, length: 287, price: 999 },
        { id: 'rx7900xt', name: 'AMD Radeon RX 7900 XT 20GB', power: 315, length: 276, price: 899 },
        { id: 'rx7800xt', name: 'AMD Radeon RX 7800 XT 16GB', power: 263, length: 267, price: 499 },
        { id: 'rx7600', name: 'AMD Radeon RX 7600 8GB', power: 165, length: 235, price: 269 }
    ],
    storage: [
        { id: 'ssd-980pro-2tb', name: 'Samsung 980 PRO 2TB NVMe', type: 'NVMe', size: 2000, price: 179 },
        { id: 'ssd-980pro-1tb', name: 'Samsung 980 PRO 1TB NVMe', type: 'NVMe', size: 1000, price: 99 },
        { id: 'ssd-970evo-1tb', name: 'Samsung 970 EVO 1TB NVMe', type: 'NVMe', size: 1000, price: 79 },
        { id: 'ssd-p3-2tb', name: 'Crucial P3 2TB NVMe', type: 'NVMe', size: 2000, price: 119 },
        { id: 'ssd-p3-1tb', name: 'Crucial P3 1TB NVMe', type: 'NVMe', size: 1000, price: 59 },
        { id: 'ssd-870evo-1tb', name: 'Samsung 870 EVO 1TB SATA', type: 'SATA', size: 1000, price: 89 },
        { id: 'hdd-4tb', name: 'Seagate Barracuda 4TB HDD', type: 'HDD', size: 4000, price: 89 },
        { id: 'hdd-2tb', name: 'WD Blue 2TB HDD', type: 'HDD', size: 2000, price: 54 }
    ],
    psu: [
        { id: 'psu-1200', name: 'Corsair HX1200 1200W 80+ Platinum', wattage: 1200, price: 279 },
        { id: 'psu-1000', name: 'Seasonic Focus GX-1000 1000W 80+ Gold', wattage: 1000, price: 179 },
        { id: 'psu-850', name: 'Corsair RM850 850W 80+ Gold', wattage: 850, price: 139 },
        { id: 'psu-750', name: 'EVGA SuperNOVA 750W 80+ Gold', wattage: 750, price: 109 },
        { id: 'psu-650', name: 'Corsair CX650 650W 80+ Bronze', wattage: 650, price: 79 },
        { id: 'psu-550', name: 'Seasonic S12III 550W 80+ Bronze', wattage: 550, price: 59 }
    ],
    case: [
        { id: 'case-lianli', name: 'Lian Li PC-O11 Dynamic', formFactor: ['ATX', 'Micro-ATX'], maxGpuLength: 420, price: 149 },
        { id: 'case-nzxt', name: 'NZXT H510 Flow', formFactor: ['ATX', 'Micro-ATX'], maxGpuLength: 381, price: 89 },
        { id: 'case-corsair', name: 'Corsair 4000D Airflow', formFactor: ['ATX', 'Micro-ATX'], maxGpuLength: 360, price: 104 },
        { id: 'case-fractal', name: 'Fractal Design Meshify C', formFactor: ['ATX', 'Micro-ATX'], maxGpuLength: 315, price: 99 },
        { id: 'case-cooler', name: 'Cooler Master MasterBox Q300L', formFactor: ['Micro-ATX'], maxGpuLength: 360, price: 49 }
    ]
};
