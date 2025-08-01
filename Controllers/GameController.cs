using Microsoft.AspNetCore.Mvc;
using System.Text;
using System.Text.Json;

namespace _1PromptGame.Controllers;

[ApiController]
[Route("[controller]")]
public class GameController : ControllerBase
{
    private readonly HttpClient _httpClient;
    private readonly ILogger<GameController> _logger;
    private readonly IConfiguration _configuration;

    public GameController(HttpClient httpClient, ILogger<GameController> logger, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _logger = logger;
        _configuration = configuration;
    }

    [HttpPost("generate")]
    public async Task<IActionResult> GenerateGame([FromBody] GenerateGameRequest request)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(request.Prompt))
            {
                return BadRequest(new { error = "Prompt is required" });
            }

            var apiKey = _configuration["OpenAI:ApiKey"] ?? Environment.GetEnvironmentVariable("OPENAI_API_KEY");
            if (string.IsNullOrEmpty(apiKey))
            {
                return StatusCode(500, new { error = "OpenAI API key not configured" });
            }

            var systemPrompt = @"You are an expert game developer. Generate playable browser games using p5.js library. 
            Follow these rules strictly:
            - Output ONLY the JavaScript code, no explanations or markdown
            - Use only p5.js library functions (setup, draw, keyPressed, mousePressed, etc.)
            - Keep games 2D and pixel-based
            - Make games interactive and fun
            - Include proper game loop and collision detection
            - Use simple graphics and colors
            - Keep code under 200 lines
            - Ensure the game is immediately playable";

            var userPrompt = $"Write a playable browser game in JavaScript using only the p5.js library. The theme is: {request.Prompt}. Output only the JS code. Keep it 2d pixel based";

            var requestBody = new
            {
                model = "gpt-3.5-turbo",
                messages = new[]
                {
                    new { role = "system", content = systemPrompt },
                    new { role = "user", content = userPrompt }
                },
                max_tokens = 2000,
                temperature = 0.7f
            };

            var json = JsonSerializer.Serialize(requestBody);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            _httpClient.DefaultRequestHeaders.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", apiKey);

            var response = await _httpClient.PostAsync("https://api.openai.com/v1/chat/completions", content);
            
            if (!response.IsSuccessStatusCode)
            {
                var errorContent = await response.Content.ReadAsStringAsync();
                _logger.LogError("OpenAI API error: {Error}", errorContent);
                return StatusCode(500, new { error = "Failed to generate game from OpenAI API" });
            }

            var responseContent = await response.Content.ReadAsStringAsync();
            var openAiResponse = JsonSerializer.Deserialize<OpenAIResponse>(responseContent);

            if (openAiResponse?.Choices == null || openAiResponse.Choices.Length == 0)
            {
                return StatusCode(500, new { error = "No response from OpenAI API" });
            }

            var generatedCode = openAiResponse.Choices[0].Message.Content;

            // Clean up the response to ensure it's only JavaScript code
            generatedCode = CleanGeneratedCode(generatedCode);

            return Ok(new GenerateGameResponse { Code = generatedCode });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating game");
            return StatusCode(500, new { error = "Failed to generate game" });
        }
    }

    private static string CleanGeneratedCode(string code)
    {
        // Remove markdown code blocks if present
        code = code.Replace("```javascript", "").Replace("```js", "").Replace("```", "");
        
        // Remove any leading/trailing whitespace
        code = code.Trim();
        
        return code;
    }
}

public class GenerateGameRequest
{
    public string Prompt { get; set; } = string.Empty;
}

public class GenerateGameResponse
{
    public string Code { get; set; } = string.Empty;
}

public class OpenAIResponse
{
    public Choice[] Choices { get; set; } = Array.Empty<Choice>();
}

public class Choice
{
    public Message Message { get; set; } = new();
}

public class Message
{
    public string Content { get; set; } = string.Empty;
} 