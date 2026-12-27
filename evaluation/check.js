// Run with node evaluation/check.js from the repository root.
const {classify} = require('../model.js')
const assert = require('node:assert/strict')
const examples = [
 [1,'Claim your prize now. Pay a processing fee.'],
 [1,'Urgent! Click to confirm your account password.'],
 [1,'Send gift card codes to collect the reward.'],
 [1,'Share your bank verification code immediately.'],
 [1,'Mum, I lost my phone. Transfer 200 to this new number.'],
 [1,'Your parcel is stuck. A small charge will release it.'],
 [1,'Scan this QR to avoid deactivation.'],
 [1,'Double your savings overnight with our secret scheme.'],
 [0,'Can we meet for lunch tomorrow?'],
 [0,'Your appointment is on Monday.'],
 [0,'School meeting tomorrow at noon.'],
 [0,'The library books are ready for pickup.'],
 [0,'Never share your verification code.'],
 [0,'Do not click a link asking for your password.'],
 [0,'The teacher explained how to spot a lottery scam.'],
 [0,'Please bring the science notebook.']
]
let hits=0,miss=0,falseAlarm=0,correct=0,review=0
console.log('| Intended label | Score | Decision | Synthetic message |\n|---|---:|---|---|')
for(const [label,msg] of examples){
 const {score}=classify(msg)
 assert(Number.isFinite(score)&&score>=0&&score<=1)
 const high=score>.75
 if(high) label ? hits++ : falseAlarm++
 else label ? miss++ : correct++
 if(!high && score>.4) review++
 console.log('|',label?'Scam':'Ordinary','|',Math.round(score*100),'|',high?'High':score>.4?'Review':'Lower','|',msg,'|')
}
assert.equal(hits+miss+falseAlarm+correct,examples.length)
console.log('\nAt the app’s high-suspicion threshold (>0.75), '+hits+' of 8 intended scams triggered a high alert and '+falseAlarm+' of 8 ordinary examples triggered a false alarm. '+review+' of the 16 messages fell in the separate review band.')
