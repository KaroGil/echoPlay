async function getMovies() {
  try {
    const response = await fetch(
      "https://ai.play.tv2.no/v4/feeds/page_01jwxh2p1me02sbhyxmht24cbp"
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Feil ved henting av filmer:", error);
  }
}

async function getMovieDetails(movieUrl: string) {
  try {
    const response = await fetch(
      `https://ai.play.tv2.no/v4/content/path/${movieUrl}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Feil ved henting av filmdetaljer:", error);
  }
}

function getMoviePoster(imageUrl: string, width = 300, height = 450) {
  // Bytt ut location=list med location=moviePoster
  const posterUrl = imageUrl.replace("location=list", "location=moviePoster");
  return `${posterUrl}&width=${width}&height=${height}`;
}

export { getMovies, getMovieDetails, getMoviePoster };
