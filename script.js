const MAP_A = [
    ['S', 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
    [1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 'E']
];

const MAP_B = [
    ['S', 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'E', 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0]
];

let currentMap = MAP_A;
let isRunning = false;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function findPositions(map) {
    let start = null;
    let end = null;
    
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 'S') {
                start = { row, col };
            } else if (map[row][col] === 'E') {
                end = { row, col };
            }
        }
    }
    
    return { start, end };
}

function isValid(map, row, col, visited) {
    const rows = map.length;
    const cols = map[0].length;
    
    return (
        row >= 0 && row < rows &&
        col >= 0 && col < cols &&
        map[row][col] !== 1 &&
        !visited[row][col]
    );
}

function getNeighbors(row, col) {
    return [
        { row: row - 1, col: col }, // Up
        { row: row, col: col + 1 }, // Right
        { row: row + 1, col: col }, // Down
        { row: row, col: col - 1 }  // Left
    ];
}

function renderGrid(map, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `${containerId}-${row}-${col}`;
            
            const value = map[row][col];
            if (value === 1) {
                cell.classList.add('wall');
            } else if (value === 'S') {
                cell.classList.add('start');
            } else if (value === 'E') {
                cell.classList.add('end');
            }
            
            container.appendChild(cell);
        }
    }
}

function updateCell(containerId, row, col, className) {
    const cell = document.getElementById(`${containerId}-${row}-${col}`);
    if (cell && !cell.classList.contains('start') && !cell.classList.contains('end')) {
        cell.classList.add(className);
    }
}

function drawPath(containerId, parentMap, start, end) {
    const path = [];
    let current = `${end.row},${end.col}`;
    const startKey = `${start.row},${start.col}`;
    
    while (current !== startKey && parentMap[current]) {
        const [row, col] = current.split(',').map(Number);
        path.push({ row, col });
        current = parentMap[current];
    }
    
    path.reverse();
    for (const pos of path) {
        updateCell(containerId, pos.row, pos.col, 'path');
    }
    
    return path.length + 1;
}

async function runBFS() {
    const containerId = 'bfs-grid';
    const { start, end } = findPositions(currentMap);
    
    const visited = Array.from({ length: 20 }, () => Array(20).fill(false));
    const parentMap = {};
    const queue = [];
    
    let nodesVisited = 0;
    const startTime = performance.now();
    
    document.getElementById('bfs-status').textContent = 'Ongoing';
    document.getElementById('bfs-status').style.color = '#d69e2e';
    
    queue.push(start);
    visited[start.row][start.col] = true;
    
    let found = false;
    
    while (queue.length > 0) {
        const current = queue.shift();
        nodesVisited++;
        
        document.getElementById('bfs-visited').textContent = nodesVisited;
        
        if (current.row !== start.row || current.col !== start.col) {
            updateCell(containerId, current.row, current.col, 'visited');
        }
        
        await sleep(30);
        
        if (current.row === end.row && current.col === end.col) {
            found = true;
            break;
        }
        
        const neighbors = getNeighbors(current.row, current.col);
        
        for (const neighbor of neighbors) {
            if (isValid(currentMap, neighbor.row, neighbor.col, visited)) {
                visited[neighbor.row][neighbor.col] = true;
                parentMap[`${neighbor.row},${neighbor.col}`] = `${current.row},${current.col}`;
                queue.push(neighbor);
            }
        }
    }
    
    const endTime = performance.now();
    const executionTime = (endTime - startTime - (nodesVisited * 30)).toFixed(2);
    document.getElementById('bfs-time').textContent = `${executionTime} ms`;
    
    if (found) {
        await sleep(500);
        const pathLength = drawPath(containerId, parentMap, start, end);
        document.getElementById('bfs-path').textContent = pathLength;
        document.getElementById('bfs-status').textContent = 'Finished';
        document.getElementById('bfs-status').style.color = '#38a169';
    } else {
        document.getElementById('bfs-status').textContent = 'Target Not Found';
        document.getElementById('bfs-status').style.color = '#e53e3e';
    }
}

async function runDFS() {
    const containerId = 'dfs-grid';
    const { start, end } = findPositions(currentMap);
    
    const visited = Array.from({ length: 20 }, () => Array(20).fill(false));
    const parentMap = {};
    const stack = [];

    let nodesVisited = 0;
    const startTime = performance.now();
    
    document.getElementById('dfs-status').textContent = 'Ongoing';
    document.getElementById('dfs-status').style.color = '#d69e2e';
    
    stack.push(start);
    visited[start.row][start.col] = true;
    
    let found = false;
    
    while (stack.length > 0) {

        const current = stack.pop();
        nodesVisited++;
        
        document.getElementById('dfs-visited').textContent = nodesVisited;
        
        if (current.row !== start.row || current.col !== start.col) {
            updateCell(containerId, current.row, current.col, 'visited');
        }
        
        await sleep(30);
        
        if (current.row === end.row && current.col === end.col) {
            found = true;
            break;
        }
        
        const neighbors = getNeighbors(current.row, current.col);
        
        for (const neighbor of neighbors) {
            if (isValid(currentMap, neighbor.row, neighbor.col, visited)) {
                visited[neighbor.row][neighbor.col] = true;
                parentMap[`${neighbor.row},${neighbor.col}`] = `${current.row},${current.col}`;
                stack.push(neighbor);
            }
        }
    }
    
    const endTime = performance.now();
    const executionTime = (endTime - startTime - (nodesVisited * 30)).toFixed(2);
    document.getElementById('dfs-time').textContent = `${executionTime} ms`;
    
    if (found) {
        await sleep(500);
        const pathLength = drawPath(containerId, parentMap, start, end);
        document.getElementById('dfs-path').textContent = pathLength;
        document.getElementById('dfs-status').textContent = 'Finished';
        document.getElementById('dfs-status').style.color = '#38a169';
    } else {
        document.getElementById('dfs-status').textContent = 'Target Not Found';
        document.getElementById('dfs-status').style.color = '#e53e3e';
    }
}

function loadMap(map) {
    currentMap = map;
    renderGrid(map, 'bfs-grid');
    renderGrid(map, 'dfs-grid');
    resetMetrics();
}

function resetMetrics() {
    document.getElementById('bfs-time').textContent = '0.00 ms';
    document.getElementById('bfs-visited').textContent = '0';
    document.getElementById('bfs-path').textContent = '0';
    document.getElementById('bfs-status').textContent = 'Ready';
    document.getElementById('bfs-status').style.color = '#319795';
    
    document.getElementById('dfs-time').textContent = '0.00 ms';
    document.getElementById('dfs-visited').textContent = '0';
    document.getElementById('dfs-path').textContent = '0';
    document.getElementById('dfs-status').textContent = 'Ready';
    document.getElementById('dfs-status').style.color = '#319795';
    
    isRunning = false;
}

async function startSimulation() {
    if (isRunning) return;
    
    isRunning = true;
    document.getElementById('btnStart').disabled = true;
    document.getElementById('btnScenario1').disabled = true;
    document.getElementById('btnScenario2').disabled = true;
    
    await Promise.all([
        runBFS(),
        runDFS()
    ]);
    
    document.getElementById('btnStart').disabled = false;
    document.getElementById('btnScenario1').disabled = false;
    document.getElementById('btnScenario2').disabled = false;
    isRunning = false;
}

document.addEventListener('DOMContentLoaded', () => {
    loadMap(MAP_A);
    
    document.getElementById('btnScenario1').addEventListener('click', () => {
        if (!isRunning) {
            loadMap(MAP_A);
        }
    });
    
    document.getElementById('btnScenario2').addEventListener('click', () => {
        if (!isRunning) {
            loadMap(MAP_B);
        }
    });
    
    document.getElementById('btnStart').addEventListener('click', () => {
        startSimulation();
    });
    
    document.getElementById('btnReset').addEventListener('click', () => {
        if (!isRunning) {
            loadMap(currentMap);
        }
    });
});
