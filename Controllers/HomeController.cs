using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using supercloudserver.Models;
using supercloudserver.Services;

namespace supercloudserver.Controllers;

public class HomeController : Controller
{
    private readonly ICloudDataService _cloudDataService;
    private readonly ILogger<HomeController> _logger;
    private readonly string _recipientEmail;

    public HomeController(ICloudDataService cloudDataService, ILogger<HomeController> logger, IConfiguration configuration)
    {
        _cloudDataService = cloudDataService;
        _logger = logger;
        _recipientEmail = configuration["EmailSettings:RecipientEmail"] ?? "sales@celexsa.com";
    }

    public IActionResult Index(string? platform, string? plan)
    {
        var vm = BuildHomeViewModel(platform, plan);

        if (TempData["SuccessMessage"] != null)
        {
            vm.SubmissionStatus = "SUCCESS";
            vm.SubmissionMessage = TempData["SuccessMessage"]?.ToString();
            vm.ReferenceCode = TempData["ReferenceCode"]?.ToString();
        }

        return View(vm);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitRequest(GetStartedViewModel model)
    {
        if (!ModelState.IsValid)
        {
            var isAjax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";
            var errorMessage = $"We couldn't send your request from this page. Please contact us directly and mention the {model.Platform} {model.Plan} plan.";
            if (isAjax)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                return Json(new { success = false, message = errorMessage, errors });
            }

            var vm = BuildHomeViewModel(model.Platform, model.Plan);
            vm.FormModel = model;
            vm.SubmissionStatus = "ERROR";
            vm.SubmissionMessage = errorMessage;
            return View("Index", vm);
        }

        var result = _cloudDataService.SubmitLead(model);
        _logger.LogInformation("New Cloud Server lead received: {Ref} - {Name} ({Email}, {Platform} {Plan}) -> Recipient: {Recipient}", 
            result.ReferenceNumber, result.FullName, result.Email, result.Platform, result.Plan, _recipientEmail);

        if (Request.Headers["X-Requested-With"] == "XMLHttpRequest")
        {
            return Json(new 
            { 
                success = true, 
                referenceNumber = result.ReferenceNumber,
                message = result.Message,
                fullName = result.FullName,
                platform = result.Platform,
                plan = result.Plan
            });
        }

        TempData["SuccessMessage"] = result.Message;
        TempData["ReferenceCode"] = result.ReferenceNumber;
        TempData["CustomerName"] = result.FullName;
        TempData["CustomerEmail"] = result.Email;
        TempData["SelectedPlan"] = $"{result.Platform} {result.Plan}";

        return RedirectToAction(nameof(Confirmation));
    }

    [HttpGet("/server-management")]
    public IActionResult ServerManagement()
    {
        var model = new ServerManagementViewModel();
        if (TempData["SuccessMessage"] != null)
        {
            ViewBag.SubmissionStatus = "SUCCESS";
            ViewBag.SubmissionMessage = TempData["SuccessMessage"]?.ToString();
            ViewBag.ReferenceCode = TempData["ReferenceCode"]?.ToString();
        }
        return View(model);
    }

    [HttpPost("/server-management")]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitServerManagement(ServerManagementViewModel model)
    {
        if (!ModelState.IsValid)
        {
            var isAjax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";
            var errorMessage = $"We could not send your request from this page. Please contact us directly and mention Server Management and your {model.SupportLevel ?? "support"} plan.";
            if (isAjax)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                return Json(new { success = false, message = errorMessage, errors });
            }

            ViewBag.SubmissionStatus = "ERROR";
            ViewBag.SubmissionMessage = errorMessage;
            return View("ServerManagement", model);
        }

        var result = _cloudDataService.SubmitServerManagementLead(model);
        _logger.LogInformation("New Server Management lead received: {Ref} - {Name} ({Email}, {SupportLevel}) -> Recipient: {Recipient}", 
            result.ReferenceNumber, result.FullName, result.Email, result.Plan, _recipientEmail);

        if (Request.Headers["X-Requested-With"] == "XMLHttpRequest")
        {
            return Json(new 
            { 
                success = true, 
                referenceNumber = result.ReferenceNumber,
                message = result.Message,
                fullName = result.FullName,
                plan = result.Plan
            });
        }

        TempData["SuccessMessage"] = result.Message;
        TempData["ReferenceCode"] = result.ReferenceNumber;
        TempData["CustomerName"] = result.FullName;
        TempData["CustomerEmail"] = result.Email;
        TempData["SelectedPlan"] = $"Server Management - {result.Plan}";

        return RedirectToAction(nameof(Confirmation));
    }

    [HttpGet("/server-migration")]
    public IActionResult ServerMigration()
    {
        var model = new ServerMigrationViewModel();
        if (TempData["SuccessMessage"] != null)
        {
            ViewBag.SubmissionStatus = "SUCCESS";
            ViewBag.SubmissionMessage = TempData["SuccessMessage"]?.ToString();
            ViewBag.ReferenceCode = TempData["ReferenceCode"]?.ToString();
        }
        return View(model);
    }

    [HttpPost("/server-migration")]
    [ValidateAntiForgeryToken]
    public IActionResult SubmitServerMigration(ServerMigrationViewModel model)
    {
        if (!ModelState.IsValid)
        {
            var isAjax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";
            var errorMessage = "We could not send your request from this page. Please contact us directly and mention Server Migration.";
            if (isAjax)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();
                return Json(new { success = false, message = errorMessage, errors });
            }

            ViewBag.SubmissionStatus = "ERROR";
            ViewBag.SubmissionMessage = errorMessage;
            return View("ServerMigration", model);
        }

        var result = _cloudDataService.SubmitServerMigrationLead(model);
        _logger.LogInformation("New Server Migration lead received: {Ref} - {Name} ({Email}, {CurrentServerType}) -> Recipient: {Recipient}", 
            result.ReferenceNumber, result.FullName, result.Email, result.Plan, _recipientEmail);

        if (Request.Headers["X-Requested-With"] == "XMLHttpRequest")
        {
            return Json(new 
            { 
                success = true, 
                referenceNumber = result.ReferenceNumber,
                message = result.Message,
                fullName = result.FullName,
                plan = result.Plan
            });
        }

        TempData["SuccessMessage"] = result.Message;
        TempData["ReferenceCode"] = result.ReferenceNumber;
        TempData["CustomerName"] = result.FullName;
        TempData["CustomerEmail"] = result.Email;
        TempData["SelectedPlan"] = $"Server Migration - {result.Plan}";

        return RedirectToAction(nameof(Confirmation));
    }

    public IActionResult Confirmation()
    {
        if (TempData["ReferenceCode"] == null)
        {
            return RedirectToAction(nameof(Index));
        }

        var result = new SubmissionResultViewModel
        {
            Success = true,
            ReferenceNumber = TempData["ReferenceCode"]?.ToString() ?? "SCS-2026-ONLINE",
            Message = TempData["SuccessMessage"]?.ToString() ?? "Your request has been received.",
            FullName = TempData["CustomerName"]?.ToString() ?? "Customer",
            Email = TempData["CustomerEmail"]?.ToString() ?? "",
            Plan = TempData["SelectedPlan"]?.ToString() ?? "Cloud Server Plan",
            SubmittedAt = DateTime.UtcNow
        };

        return View(result);
    }

    public IActionResult Plans(string? platform)
    {
        return Redirect("/#plans");
    }

    public IActionResult Compare()
    {
        var vm = BuildHomeViewModel(null, null);
        return View(vm);
    }

    public IActionResult Contact(string? platform, string? plan, string? price, string? billing, string? specs)
    {
        var form = new GetStartedViewModel();
        if (!string.IsNullOrEmpty(platform)) form.Platform = platform;
        if (!string.IsNullOrEmpty(plan))
        {
            form.Plan = plan;
            var billingText = string.IsNullOrWhiteSpace(billing) ? "Monthly" : billing;
            var priceText = string.Equals(plan, "Custom", StringComparison.OrdinalIgnoreCase)
                ? "Custom quotation required."
                : (string.IsNullOrWhiteSpace(price) ? "See selected plan" : price);
            var osText = string.IsNullOrWhiteSpace(platform) ? "Linux" : platform;
            var specsLine = string.IsNullOrWhiteSpace(specs) ? string.Empty : $"\nSelected Specs: {specs}";
            form.Message = $"Operating System: {osText} Cloud Server\nSelected Cloud Plan: {plan}{specsLine}\nRecommended Price: {priceText}\nBilling Period: {billingText}";
        }
        ViewBag.SelectedBilling = billing;
        return View(form);
    }

    [HttpGet]
    [Route("cloud-servers/linux")]
    [Route("linux-cloud-server")]
    public IActionResult LinuxCloudServer(string? plan)
    {
        return Redirect("/#plans");
    }

    [HttpGet]
    [Route("cloud-servers/windows")]
    [Route("windows-cloud-server")]
    public IActionResult WindowsCloudServer(string? plan)
    {
        return Redirect("/#plans");
    }

    [Route("privacy")]
    public IActionResult Privacy()
    {
        return View();
    }

    [Route("terms")]
    [Route("terms-and-conditions")]
    public IActionResult Terms()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }

    private HomeViewModel BuildHomeViewModel(string? platform, string? plan)
    {
        var activePlatform = string.Equals(platform, "Windows", StringComparison.OrdinalIgnoreCase) ? "Windows" : "Linux";
        
        var formModel = new GetStartedViewModel
        {
            Platform = activePlatform
        };

        if (!string.IsNullOrWhiteSpace(plan))
        {
            formModel.Plan = plan switch
            {
                "1gb" or "1 GB" => "1 GB (₹250/month)",
                "20gb" or "20 GB" => "20 GB (₹500/month)",
                "unlimited" or "Unlimited" => "Unlimited (₹2,500/month)",
                _ => plan
            };
        }

        return new HomeViewModel
        {
            LinuxPlans = _cloudDataService.GetLinuxPlans(),
            WindowsPlans = _cloudDataService.GetWindowsPlans(),
            Faqs = _cloudDataService.GetFaqs(),
            ActivePlatformTab = activePlatform,
            FormModel = formModel,
            SelectedPlanId = plan
        };
    }
}
