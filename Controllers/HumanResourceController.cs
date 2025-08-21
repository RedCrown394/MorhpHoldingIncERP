using Microsoft.AspNetCore.Mvc;

public class HumanResourceController : Controller
{
    public IActionResult Index()
    {
        return View();
    }
}