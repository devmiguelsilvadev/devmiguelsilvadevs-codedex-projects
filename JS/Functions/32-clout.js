//totalViews = recentTikTokViews, recentInstagramViews, recentYouTubeViews//

const recentTikTokViews = [1932, 2300, 453, 5222, 6733, 7402, 8334];
const recentInstagramViews = [936, 2576, 453, 7013, 5489, 7402, 3921];
const recentYouTubeViews = [2300, 453, 5222, 989, 6733, 7402, 2789];

//const totalViews = recentTikTokViews + recentInstagramViews + recentYouTubeViews;
//const viewsArray = [recentTikTokViews, recentInstagramViews, recentYouTubeViews];

function mean(viewsArray) {
  let totalViews = 0;

  for(let i = 0; i < viewsArray.length; i++) {
    totalViews = totalViews + viewsArray[i];
  }

  return totalViews / viewsArray.length; // final
}

function median(viewsArray) {
  const medianAndSort = viewsArray.sort(function(a, b) { return a - b; } ); // The formula
  const medianAndRandom = Math.floor(viewsArray.length / 2);

  return medianAndSort[medianAndRandom]; // final
}

console.log ("TikTok");
console.log ("Mean:", mean(recentTikTokViews) );
console.log ("Median:", median(recentTikTokViews) );

console.log ("");

console.log ("Instagram");
console.log ("Mean:", mean(recentInstagramViews) );
console.log ("Median:", median(recentInstagramViews) );

console.log ("");

console.log ("YouTube");
console.log ("Mean:", mean(recentYouTubeViews) );
console.log ("Median:", median(recentYouTubeViews) );
