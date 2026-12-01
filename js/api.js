export async function fetchData() {
    try {
        let response = await fetch('./data/plants.json')
        if (!response.ok) throw new Error(response.status);
        const data = response.json()
      return data
    }
    catch (error) { 
        console.log('erora')
        console.error('fetch data :', error) }
}