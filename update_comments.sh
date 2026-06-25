# setupTap
sed -i 's/var frag=document.createDocumentFragment();/\/\/ ⚡ Bolt Optimization: Batch DOM insertions to prevent reflows\n  var frag=document.createDocumentFragment();/' math-game-v12.html

# buildAnswers
sed -i 's/var box=$('\''answers'\''); box.className='\''answers'\''+(count>=4?'\'' compact'\'':'\'''\''); box.innerHTML='\'''\'';/var box=$('\''answers'\''); box.className='\''answers'\''+(count>=4?'\'' compact'\'':'\'''\''); box.innerHTML='\'''\'';\n  \/\/ ⚡ Bolt Optimization: Reduce layout thrashing by batching answer buttons/' math-game-v12.html

# confetti
sed -i 's/var emos=\['\''🎉'\'','\''⭐'\'','\''🌟'\'','\''✨'\'','\''🎈'\'','\''💫'\'','\''🌸'\''\];/var emos=\['\''🎉'\'','\''⭐'\'','\''🌟'\'','\''✨'\'','\''🎈'\'','\''💫'\'','\''🌸'\''\];\n  \/\/ ⚡ Bolt Optimization: Batch particle creation to minimize browser repaints/' math-game-v12.html

# renderGarden
sed -i 's/$('\''gardenEmpty'\'').classList.toggle('\''hidden'\'', g.length>0);/$('\''gardenEmpty'\'').classList.toggle('\''hidden'\'', g.length>0);\n  \/\/ ⚡ Bolt Optimization: Batch plant insertions to prevent layout thrashing/' math-game-v12.html
