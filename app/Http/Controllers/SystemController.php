<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Exception;

class SystemController extends Controller
{
    /**
     * Put the PC to sleep - Ultimate break enforcer! 😈💤
     */
    public function sleepPC(Request $request)
    {
        // Log the aggressive wellness enforcement
        Log::info('🚨 BREAK TIME SLEEP ENFORCED! 💤', [
            'user' => auth()->user()->name ?? 'Unknown',
            'time' => now(),
            'reason' => 'User ignored 5 PM break notification - SLEEP MODE ACTIVATED!',
            'ip' => $request->ip(),
            'user_agent' => $request->userAgent()
        ]);

        // Determine OS and execute appropriate sleep command
        $os = PHP_OS_FAMILY;
        
        try {
            $command = '';
            $message = '';
            
            switch ($os) {
                case 'Linux':
                    // Linux sleep command - SUSPEND THE WORKAHOLIC! 😴
                    $command = 'sudo systemctl suspend';
                    $message = 'Linux sleep activated - Sweet dreams, code warrior! ⚔️💤';
                    break;
                    
                case 'Darwin': // macOS
                    // macOS sleep command
                    $command = 'pmset sleepnow';
                    $message = 'macOS sleep activated - Time for a power nap! 🍎💤';
                    break;
                    
                case 'Windows':
                    // Windows sleep command
                    $command = 'rundll32.exe powrprof.dll,SetSuspendState 0,1,0';
                    $message = 'Windows sleep activated - Your productivity has been... suspended! 😎💤';
                    break;
                    
                default:
                    Log::warning('Unsupported OS for sleep command', ['os' => $os]);
                    return response()->json([
                        'success' => false,
                        'message' => "Unsupported OS: {$os}. But nice try avoiding your break! 😏"
                    ], 400);
            }
            
            // Log the command being executed
            Log::info('Executing sleep command', [
                'os' => $os,
                'command' => $command
            ]);
            
            // Execute the sleep command - GOODNIGHT! 😈
            exec($command . ' 2>&1', $output, $returnCode);
            
            if ($returnCode === 0) {
                Log::info('Sleep command executed successfully', [
                    'output' => $output,
                    'return_code' => $returnCode
                ]);
                
                return response()->json([
                    'success' => true,
                    'message' => $message,
                    'os' => $os,
                    'enforcement_level' => 'MAXIMUM 😈💤'
                ]);
            } else {
                Log::error('Sleep command failed', [
                    'command' => $command,
                    'output' => $output,
                    'return_code' => $returnCode
                ]);
                
                return response()->json([
                    'success' => false,
                    'message' => 'Sleep command failed - but you still need a break! 😤',
                    'error' => implode('\n', $output)
                ], 500);
            }
            
        } catch (Exception $e) {
            Log::error('Exception during sleep command execution', [
                'error' => $e->getMessage(),
                'os' => $os,
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to execute sleep command - but seriously, take a break! 🙄',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Test endpoint to check if sleep functionality is available
     */
    public function testSleep(Request $request)
    {
        $os = PHP_OS_FAMILY;
        
        return response()->json([
            'os' => $os,
            'can_sleep' => in_array($os, ['Linux', 'Darwin', 'Windows']),
            'message' => "Running on {$os} - Sleep enforcement " . 
                        (in_array($os, ['Linux', 'Darwin', 'Windows']) ? 'READY! 😈💤' : 'not available 😢'),
            'warning' => '⚠️ This will actually put your PC to sleep! Save your work first! ⚠️'
        ]);
    }
}