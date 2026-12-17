// Stable names decouple placements from the atlas layout. First frame is the fallback.
const environmentArt={
 plants:{flowers:[0,1,2,3],mushrooms:[4],fern:[5],reeds:[6],lotus:[7],stone:[8,8,8,15],leaves:[14]},
 buildings:{logs:[9],barrel:[10],steps:[11]},
 bridge:{lantern:[12],rail:[13]}
}
const gardenFrames=[
 [28,40,268,248],[334,40,276,246],[641,42,280,247],[953,43,275,239],
 [38,364,240,232],[316,344,299,257],[635,334,288,268],[946,372,286,214],
 [27,648,267,250],[329,669,274,224],[674,653,216,252],[945,682,288,208],
 [56,940,190,291],[316,1007,301,187],[631,996,305,204],[944,996,287,202]
]
const gardenImage=new Image()
gardenImage.src='assets/environment/garden.webp'
