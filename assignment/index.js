
// SECTION 1: Array Advanced Methods

console.log('--- SECTION 1: Array Advanced Methods ---');

const gadgets = [
    { name: 'Smartphone', price: 800, stock: 12 },
    { name: 'Laptop', price: 1500, stock: 5 },
    { name: 'Headphones', price: 200, stock: 30 },
    { name: 'Smartwatch', price: 300, stock: 0 }
];

// --- Task 1.1: map vs forEach vs reduce (Behavior Study) ---
console.log('\n--- Task 1.1: map vs forEach vs reduce ---');

console.log('>> Running .map() Transformation:');
const gadgetNamesUpper = gadgets.map((item, index) => {
    console.log(`[map] Processing index ${index}: ${item.name}`);
    return item.name.toUpperCase();
});
console.log('Final map output:', gadgetNamesUpper);

console.log('\n>> Running .forEach() (No return, just side effects):');
const forEachResult = [];
gadgets.forEach((item, index) => {
    console.log(`[forEach] At index ${index}, name is ${item.name}`);
    forEachResult.push(item.name.toLowerCase());
});
console.log('Final manual forEach list:', forEachResult);

console.log('\n>> Running .reduce() (Aggregating to a string):');
const gadgetSummary = gadgets.reduce((acc, curr, index) => {
    console.log(`[reduce] Step ${index} | Acc length: ${acc.length} | Current: ${curr.name}`);
    return acc + (index === 0 ? '' : ', ') + curr.name;
}, '');
console.log('Final reduce string:', gadgetSummary);


// --- Task 1.2: filter + reduce Combination ---
console.log('\n--- Task 1.2: filter + reduce Combination ---');

const processInventory = (minStock) => {
    console.log(`\n>> Testing Condition: stock > ${minStock}`);

    const filtered = gadgets.filter(g => {
        const isMatch = g.stock > minStock;
        console.log(`[filter] ${g.name} (stock: ${g.stock}) -> ${isMatch ? 'PASS' : 'FAIL'}`);
        return isMatch;
    });

    const totalValue = filtered.reduce((total, g) => {
        const itemVal = g.price * g.stock;
        console.log(`[reduce] Adding ${g.name} worth ${itemVal} to total ${total}`);
        return total + itemVal;
    }, 0);

    console.log(`Total Value for stock > ${minStock}: $${totalValue}`);
};

processInventory(5);
processInventory(0);


// --- Task 1.3: Custom Array Method Simulation (Hard) ---
console.log('\n--- Task 1.3: Custom Array Method Simulation ---');

function myCustomFilter(array, callback) {
    const output = [];
    console.log('[customFilter] Starting loop...');
    for (let i = 0; i < array.length; i++) {
        const result = callback(array[i], i, array);
        console.log(`[customFilter] Executing callback for index ${i}... Result: ${result}`);
        if (result) {
            output.push(array[i]);
        }
    }
    return output;
}

const expensiveGadgetsCustom = myCustomFilter(gadgets, g => g.price > 500);
const expensiveGadgetsNative = gadgets.filter(g => g.price > 500);

console.log('Custom Filter Result:', expensiveGadgetsCustom);
console.log('Native Filter Result:', expensiveGadgetsNative);
console.log('Match?', JSON.stringify(expensiveGadgetsCustom) === JSON.stringify(expensiveGadgetsNative));

// SECTION 2: JavaScript Behind the Scenes

console.log('\n--- SECTION 2: JavaScript Behind the Scenes ---');

// --- Task 2.1: Hoisting Reality Check ---
console.log('\n--- Task 2.1: Hoisting Reality Check ---');

try {
    console.log('[hoist] Accessing varX before declaration:', varX);
} catch (e) {
    console.log('[hoist] Accessing varX failed:', e.message);
}

try {
    console.log('[hoist] Accessing letY before declaration...');
    console.log(letY);
} catch (e) {
    console.log('[hoist] Accessing letY failed (ReferenceError expected):', e.message);
}

console.log('[hoist] Calling hoistedFunc() before it is defined:', hoistedFunc());

var varX = 'I am varX';
let letY = 'I am letY';

function hoistedFunc() {
    return 'hoistedFunc executed successfully!';
}

try {
    console.log('[hoist] Calling arrowFunc() before definition...');
    arrowFunc();
} catch (e) {
    console.log('[hoist] Call failed:', e.message);
}

const arrowFunc = () => console.log('I am an arrow function');


// --- Task 2.2: Call Stack Observation ---
console.log('\n--- Task 2.2: Call Stack Observation ---');

function first() {
    console.log('[stack] Entering first()');
    second();
    console.log('[stack] Exiting first()');
}

function second() {
    console.log('[stack] Entering second()');
    setTimeout(() => {
        console.log('[stack] ASYNC: setTimeout callback running');
    }, 0);
    third();
    console.log('[stack] Exiting second()');
}

function third() {
    console.log('[stack] Entering third()');
    console.log('[stack] Exiting third()');
}

first();


// --- Task 2.3: Closure Proof ---
console.log('\n--- Task 2.3: Closure Proof ---');

function createSecretCounter(initial) {
    let internalValue = initial;
    console.log(`[closure] Counter created with initial value: ${internalValue}`);

    return function () {
        internalValue += 5;
        console.log(`[closure] Internal value updated to: ${internalValue}`);
        return internalValue;
    };
}

const myCounter = createSecretCounter(10);
myCounter();
myCounter();

let outerVal = 100;
function leakTest() {
    return () => console.log(`[closure] Closure captured outerVal: ${outerVal}`);
}

const printOuter = leakTest();
printOuter();
outerVal = 500;
console.log('[closure] Changed outerVal to 500');
printOuter();
// SECTION 3: Destructuring, Rest & Spread

console.log('\n--- SECTION 3: Destructuring, Rest & Spread ---');

// --- Task 3.1: Destructuring with Defaults ---
console.log('\n--- Task 3.1: Destructuring with Defaults ---');

const userProfile = {
    username: 'CodeBug',
    email: 'bug@js.com',
};

const { username, email, location = 'Global', age = 25 } = userProfile;

console.log('[destruct] Extracted values:');
console.log(`- Username: ${username}`);
console.log(`- Location (Defaulted): ${location}`);
console.log(`- Age (Defaulted): ${age}`);


// --- Task 3.2: Rest Operator in Functions ---
console.log('\n--- Task 3.2: Rest Operator in Functions ---');

function analyzeScores(name, ...scores) {
    console.log(`[rest] Processing scores for ${name}:`, scores);
    if (scores.length === 0) return 'No scores provided';

    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
    console.log(`[rest] Calculated average: ${average.toFixed(2)}`);
    return average;
}

analyzeScores('Dev A', 80, 90, 75);
analyzeScores('Dev B', 100);
analyzeScores('Dev C');


// --- Task 3.3: Spread Operator & References ---
console.log('\n--- Task 3.3: Spread Operator & References ---');

const originalGadget = {
    type: 'Tablet',
    specs: { ram: '8GB', screen: '10 inch' }
};

const referenceGadget = originalGadget;

const shallowCopyGadget = { ...originalGadget };

console.log('[spread] Modifying originalGadget.type...');
originalGadget.type = 'Pro Tablet';

console.log(`Ref Check: Reference type is ${referenceGadget.type} (Matches original)`);
console.log(`Ref Check: Shallow copy type is ${shallowCopyGadget.type} (Remains "Tablet")`);

console.log('[spread] Modifying originalGadget.specs.ram (NESTED)...');
originalGadget.specs.ram = '16GB';

console.log(`Nested Ref Check: Reference RAM is ${referenceGadget.specs.ram}`);
console.log(`Nested Ref Check: Shallow copy RAM is ${shallowCopyGadget.specs.ram} (UH OH! Spread only copies first level!)`);


// FINAL PROJECT: JavaScript Data Processor App

console.log('\n--- 🚀 FINAL PROJECT: JavaScript Data Processor App ---');

const projectData = [
    { id: 1, title: 'Fix Bug', category: 'Dev', effort: 5, status: 'DONE' },
    { id: 2, title: 'Write Docs', category: 'Writer', effort: 2, status: 'PENDING' },
    { id: 3, title: 'Plan Sprint', category: 'Dev', effort: 8, status: 'PENDING' },
    { id: 4, title: 'Code Review', category: 'Dev', effort: 3, status: 'DONE' }
];

function createProcessor(appName) {
    let logCount = 0;
    console.log(`[final] App "${appName}" initialized (Closure scope active)`);

    return {
        processTasks(data) {
            logCount++;
            console.log(`[final] Run #${logCount} started...`);

            const result = data
                .filter(({ status }) => status === 'DONE') 
                .map(task => {
                    console.log(`[final] Mapping task: ${task.title}`);
                    return { ...task, processed: true }; 
                })
                .reduce((summary, { effort }) => {
                    return { ...summary, totalEffort: summary.totalEffort + effort };
                }, { totalEffort: 0, itemsCount: data.filter(t => t.status === 'DONE').length });

            console.log(`[final] Process complete. Result:`, result);
            return result;
        }
    };
}

const myApp = createProcessor('Deepmind-JS-Tools');
myApp.processTasks(projectData);


console.log('\n// ===== Experiment Logs =====');

const behaviors = [
    {
        observation: 'Spread operator vs Nested Objects',
        outcome: 'Learned that spread operator only creates a shallow copy. Changing a nested object property in the original reflects in the copy because they share the same reference for that nested object.'
    },
    {
        observation: 'Temporal Dead Zone (let/const)',
        outcome: 'Tried to access a "let" variable before its line of declaration. Unlike "var" (which gives undefined), "let" throws a ReferenceError immediately, stopping execution if not caught.'
    },
    {
        observation: 'Closure Variable Persistence',
        outcome: 'Function returned from createSecretCounter remembered its internalValue even after the outer function finished executing. It effectively became a private state.'
    }
];

behaviors.forEach((b, i) => {
    console.log(`\nExperiment #${i + 1}: ${b.observation}`);
    console.log(`Log Status: [RUMTIME VERIFIED]`);
    console.log(`Insight: ${b.outcome}`);
});

console.log('\n--- END OF ASSIGNMENT ---');



