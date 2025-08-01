# 1PromptGame - AI Game Generator

A C# ASP.NET Core web API that generates playable browser games using AI. Users can input a theme or idea, and the application will generate a complete p5.js game that runs directly in the browser.

## Features

- **AI-Powered Game Generation**: Uses OpenAI's GPT-3.5-turbo to generate unique games based on user prompts
- **Neo-Tech UI Design**: Dark theme with neon highlights (blues, purples, cyans)
- **Real-time Game Play**: Generated games run immediately in a sandboxed iframe
- **Code Viewing**: Toggle to view and copy the generated JavaScript code
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **No Database Required**: Stateless application perfect for cloud hosting

## Technology Stack

- **Backend**: ASP.NET Core 8.0
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **AI Integration**: OpenAI API (GPT-3.5-turbo)
- **Game Engine**: p5.js library
- **Hosting**: Railway-ready

## API Endpoints

### POST /game/generate
Generates a playable game based on the provided prompt.

**Request Body:**
```json
{
  "prompt": "space shooter with asteroids"
}
```

**Response:**
```json
{
  "code": "// Generated p5.js game code..."
}
```

## Local Development Setup

### Prerequisites
- .NET 8.0 SDK
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 1PromptGame
   ```

2. **Set up OpenAI API Key**
   
   **Option A: Environment Variable (Recommended)**
   ```bash
   # Windows
   set OPENAI_API_KEY=your-api-key-here
   
   # macOS/Linux
   export OPENAI_API_KEY=your-api-key-here
   ```

   **Option B: appsettings.json**
   ```json
   {
     "OpenAI": {
       "ApiKey": "your-api-key-here"
     }
   }
   ```

3. **Restore dependencies**
   ```bash
   dotnet restore
   ```

4. **Run the application**
   ```bash
   dotnet run
   ```

5. **Access the application**
   - Web UI: http://localhost:5000
   - API Documentation: http://localhost:5000/swagger

## Railway Deployment

### Prerequisites
- Railway account
- GitHub repository with the project

### Deployment Steps

1. **Connect to Railway**
   - Go to [Railway Dashboard](https://railway.app/dashboard)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

2. **Configure Environment Variables**
   - In your Railway project dashboard, go to "Variables"
   - Add the following environment variable:
     - `OPENAI_API_KEY`: Your OpenAI API key

3. **Deploy**
   - Railway will automatically detect it's a .NET project
   - The build process will install dependencies and build the application
   - Railway will expose the application on a public URL

4. **Verify Deployment**
   - Visit the provided Railway URL
   - Test the game generation functionality

### Railway Configuration

The application is configured to work with Railway out of the box:

- **Port**: Uses `PORT` environment variable (Railway sets this automatically)
- **HTTPS**: Railway handles SSL certificates
- **Static Files**: Served from `wwwroot` directory
- **API**: Available at `/game/generate` endpoint

## Usage

1. **Generate a Game**
   - Enter a theme or idea in the text input
   - Click "Generate Game" or press Enter
   - Wait for the AI to create your game

2. **Play the Game**
   - The generated game will appear in the iframe
   - Interact with the game using mouse/keyboard as designed

3. **View Code**
   - Click "Show Code" to view the generated JavaScript
   - Use "Copy Code" to copy the code to clipboard

4. **Create New Game**
   - Click "New Game" to start over with a new prompt

## Project Structure

```
1PromptGame/
├── Controllers/
│   └── GameController.cs          # API endpoint for game generation
├── wwwroot/
│   ├── index.html                 # Main application page
│   ├── styles.css                 # Neo-tech theme styles
│   └── script.js                  # Frontend functionality
├── Program.cs                     # Application entry point
├── 1PromptGame.csproj            # Project file with dependencies
├── appsettings.json              # Configuration
└── README.md                     # This file
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `PORT` | Port for the application (set by Railway) | No |

## Troubleshooting

### Common Issues

1. **"OpenAI API key not found"**
   - Ensure `OPENAI_API_KEY` environment variable is set
   - Check that the API key is valid and has sufficient credits

2. **Game generation fails**
   - Check the browser console for error messages
   - Verify the API endpoint is accessible
   - Ensure the prompt is not empty

3. **Games don't load in iframe**
   - Check that p5.js CDN is accessible
   - Verify the generated code is valid JavaScript

### Development Tips

- Use the Swagger UI at `/swagger` to test the API directly
- Check application logs for detailed error information
- Test with simple prompts first (e.g., "simple bouncing ball")

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
- Check the troubleshooting section above
- Review the application logs
- Open an issue on GitHub 