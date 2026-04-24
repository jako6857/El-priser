export async function fetchPrices(region = "DK2") {
  const getFormattedDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return { year, dateString: `${month}-${day}` };
  };

  try {
    let today = new Date();
    let { year, dateString } = getFormattedDate(today);

    let url = `https://www.elprisenligenu.dk/api/v1/prices/${year}/${dateString}_${region}.json`;

    console.log("Trying today:", url);

    let response = await fetch(url);

    // If today's data isn't available, try yesterday's data
    if (!response.ok) {
      today.setDate(today.getDate() - 1);

      const fallback = getFormattedDate(today);

      url = `https://www.elprisenligenu.dk/api/v1/prices/${fallback.year}/${fallback.dateString}_${region}.json`;

      console.log("Fallback to yesterday:", url);

      response = await fetch(url);
    }

    if (!response.ok) {
      console.error("Both requests failed");
      return [];
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Fetch failed:", error);
    return [];
  }
}