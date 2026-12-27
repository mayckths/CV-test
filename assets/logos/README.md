Logos for "Teams I have worked with". All remain trademarks of their owners.

This folder holds the official files as downloaded:
- google.svg, accuweather.svg, logitech.svg, gm.svg, cinnabon.svg: from Wikimedia Commons.
- bizagi.svg, bairesdev.svg, huge.svg, novo.svg, countingwomenswork.png, uniandes.svg (the version with the name, taken
  from the header of uniandes.edu.co): from each organisation's own website.
- ekoomedia.png: supplied by Mayck, made transparent.

mono/ holds what the page shows: each logo rendered at 260px tall and turned into one flat colour (the page's ink,
#1f1c1c) so all twelve are exactly the same grey once the page applies one opacity. Shapes are not redrawn. In
Cinnabon the light details inside the dark shape are made transparent, and the white background of the Counting
Women's Work file is removed; every other logo is simply filled with the one colour.

color/ holds the same renders in their own colours, cropped to exactly the same pixel size as their mono twins. The page
stacks the two and cross-fades to colour on hover, so the two files of a logo must always be regenerated together.
The colour files are fetched only on devices with a pointer that can hover, when the row comes near the screen.

On the preview the cursor shows the logos through a black lens. There the page turns only black ink to white, in the
browser, and leaves brand colours as they are. A brand whose logo has its own colour on black names it with
data-on-black on its colour image (Huge: #ea338e). No file here is changed for that.
