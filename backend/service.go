package main

import (
	"errors"

	"github.com/spf13/viper"
)

// enrichPrompt applies configured system prompt guardrails to the user's text.
func enrichPrompt(text string) string {
	sys := viper.GetString("system_prompt")
	if sys == "" {
		return text
	}
	return sys + "\n\nUser: " + text
}

// GenerateImage is a placeholder for Stable Diffusion / image generator integration.
// TODO: Manually integrate Stable Diffusion model invocation here.
func GenerateImage(prompt string) (string, error) {
	if prompt == "" {
		return "", errors.New("empty prompt")
	}
	// Placeholder: return a public placeholder image URL.
	// Replace with real image generation call and return a signed URL or binary.
	return "https://via.placeholder.com/1024.png?text=Generated+Image", nil
}

// TODO: Add UploadToDisplay(imagePath string) error for E-Paper/digital signage.
