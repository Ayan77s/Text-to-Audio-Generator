param(
    [string]$Text,
    [string]$Voice,
    [string]$OutPath,
    [int]$Rate,
    [string]$TextPath
)

if ($TextPath -and (Test-Path $TextPath)) {
    $Text = Get-Content $TextPath -Raw
}
try {
    Write-Host "Initializing Speech Synthesizer..."
    Add-Type -AssemblyName System.Speech
    $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
    
    if ($Voice) {
        try { 
            $synth.SelectVoice($Voice)
            Write-Host "Selected voice: $Voice"
        }
        catch { 
            Write-Host "Warning: Could not select voice $Voice, using default."
        }
    }
    
    $synth.Rate = $Rate
    
    # Use a standard WAV format for maximum compatibility (44.1kHz, 16-bit, Mono)
    $audioFormat = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(44100, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
    $synth.SetOutputToWaveFile($OutPath, $audioFormat)
    
    Write-Host "Synthesizing text of length: $($Text.Length)"
    $synth.Speak($Text)
    
    $synth.Dispose()
    Write-Host "Synthesis complete. File saved to: $OutPath"
    exit 0
}
catch {
    Write-Error "Synthesis Failed: $($_.Exception.Message)"
    exit 1
}
