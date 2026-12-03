export const setUrlStorage = (identifier:string, longURL:string): void  => {
  localStorage.setItem(identifier, longURL);
}

export const getUrl = (identifier:any): any => {
    const url = localStorage.getItem(identifier)
    if (!url){
        return "uh oh, the url could not be found"
     }
     else if(url.includes("http://www.") || url.includes("https://www.")){
      window.location.href = url
     }
     else window.location.href = "https://www." + url
}

