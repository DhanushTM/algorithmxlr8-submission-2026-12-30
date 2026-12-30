const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const n = parseInt(data[0]);
const nums = data[1].split(/\s+/).map(Number);

// Write your solution here.
// Print "true" if any value appears at least twice, otherwise "false".
function isDuplicate(nums,n){
    let seen = new Set();
    for(let i=0;i<n;i++){
        if(seen.has(nums[i])){
            console.log(true);
            return;
        }
        seen.add(nums[i]);
    }
    console.log(false);
}

isDuplicate(nums, n);