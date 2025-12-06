using Microsoft.AspNetCore.Mvc;

namespace TicketsAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TicketsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetTickets()
        {
            var tickets = new List<object>
            {
                new {
                    Id = 1,
                    ShortDescription = "Login not working",
                    Description = "User unable to login with correct credentials",
                    CreatedDate = DateTime.Now.AddDays(-3),
                    Severity = "High",
                    TargetDate = DateTime.Now.AddDays(2),
                    Status = "Open"
                },
                new {
                    Id = 2,
                    ShortDescription = "UI alignment issue",
                    Description = "Dashboard icons overlap on mobile screens",
                    CreatedDate = DateTime.Now.AddDays(-1),
                    Severity = "Medium",
                    TargetDate = DateTime.Now.AddDays(5),
                    Status = "In Progress"
                },
                new {
                    Id = 3,
                    ShortDescription = "UI alignment issue",
                    Description = "Dashboard icons overlap on mobile screens",
                    CreatedDate = DateTime.Now.AddDays(-1),
                    Severity = "Low",
                    TargetDate = DateTime.Now.AddDays(5),
                    Status = "Closed"
                }
            };

            return Ok(tickets);
        }
    }
}
