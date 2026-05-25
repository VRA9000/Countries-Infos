async function getData(select) {

       const country = document.querySelector("#countryName").value;
       /* const country = select.value; */
      try {
       
        const response = await fetch(`https://restcountries.com/v3.1/name/${country}`);

        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
         }

        const data = await response.json();
        
        const countryInput = document.querySelector("#country-input");
        countryInput.textContent ="Country: " + country;
        const title ="Capital: " + data[0].capital;
        const timeZone = data[0].timezones;
        const currency = data[0].currencies.symbol;
        const population = data[0].population;
        //const languages = data[0].languages;
        const flags = data[0].flags.png;

        let h3 = document.querySelector("figure.country-card h3");
        h3.textContent = title;

        let timezoneEl = document.querySelector("#timezone");
        timezoneEl.textContent ="Time Zone: " + timeZone;

        let p = document.querySelector("figure.country-card p");
        p.textContent = currency;

        let populationEl = document.querySelector("#population");
        populationEl.textContent = "Population: " + population;

       // let languagesEl = document.querySelector("#languages");
        //languagesEl.textContent = languages;

        let flagsEl = document.querySelector(".country-card #flags");
        flagsEl.src = flags;

        
        }catch (error) {
           console.error("Fetch failed:", error.message);
  }
}