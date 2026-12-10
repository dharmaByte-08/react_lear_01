import Card from './components/card'
import User from './components/user'

function App() {

  
  const jobs = [
    {
      brandlogo: "https://cdn.vectorstock.com/i/1000v/37/38/google-logo-vector-58333738.jpg",
      name: "Google",
      dateposted: "5 days ago",
      post: "Software Engineer II",
      tag1: "Full Time",
      tag2: "Junior Level",
      salary: "$80,000 - $110,000",
      location: "Bangalore, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVjO3xVpvGTUjedAjW1VILWHHJRuhK5juAfKpSKMK1qg&s=10",
      name: "Amazon",
      dateposted: "10 weeks ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salary: "$90,000 - $125,000",
      location: "Hyderabad, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6TvzDsHqm4fNs9P7LxArBAmKTHTHvP1sajbvCQCRXLw&s=10",
      name: "Meta",
      dateposted: "2 days ago",
      post: "React.js Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      salary: "$100,000 - $140,000",
      location: "Mumbai, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ2WwEvTUHVPlvyQ2-TnGqUOloNMydpv5M9-73YQvjHg&s=10",
      name: "Apple",
      dateposted: "1 month ago",
      post: "iOS Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salary: "$110,000 - $150,000",
      location: "Bangalore, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmbvAPIPovrWC5bH9BHdw6x5ET0orzJ6FcWA6irZdZVw&s=10",
      name: "Microsoft",
      dateposted: "1 week ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salary: "$85,000 - $115,000",
      location: "Pune, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtaKUVn5dhv3d0iz1kwhaR_zqbUUjIHQKpklFBNbLvKg&s=10",
      name: "Netflix",
      dateposted: "3 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salary: "$120,000 - $180,000",
      location: "Mumbai, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzFdSOxVWoqbum0CGKenPrk_t_PFKhWeHdZ_0c0EUcKA&s=10",
      name: "NVIDIA",
      dateposted: "4 days ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      salary: "$95,000 - $135,000",
      location: "Hyderabad, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHZKMDmPGhQfZ6VfDf-3e_ORfJGUcNsaS3gmPzPJ0Lsg&s=10",
      name: "Adobe",
      dateposted: "2 months ago",
      post: "UI/UX Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      salary: "$70,000 - $95,000",
      location: "Noida, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTryjghVtlUo91RnbuEKK_FLLRzEOeiQXZNtl90lrTK7A&s=10",
      name: "IBM",
      dateposted: "6 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      salary: "$80,000 - $120,000",
      location: "Chennai, India"
    },
    {
      brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTisugoW5xtO64rlUI9JB_-Akr2AnknL-yxwKcN_mFSvQ&s=10",
      name: "Oracle",
      dateposted: "1 month ago",
      post: "Laravel Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salary: "$90,000 - $130,000",
      location: "Gurugram, India"
    }
  ];

  return (
    <div className="parent">      
      {jobs.map(function(elem, idx){

        return <div key={idx}>
          <Card 
          name={elem.name}
          dateposted={elem.dateposted}
          post={elem.post}
          tag1={elem.tag1}
          tag2={elem.tag2}
          salary={elem.salary}
          location={elem.location}
          brandlogo={elem.brandlogo}
          />
        </div>
      })
    }

    </div>
  )
}

export default App
