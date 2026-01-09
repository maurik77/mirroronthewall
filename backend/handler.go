package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/rs/zerolog/log"
)

type generateRequest struct {
	Text string `json:"text" binding:"required"`
}

type generateResponse struct {
	ImageURL string `json:"imageUrl"`
}

func generateHandler(c *gin.Context) {
	var req generateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request"})
		return
	}

	// Enforce one generation at a time
	generationMutex.Lock()
	defer generationMutex.Unlock()

	log.Info().Str("text", req.Text).Msg("received generate request")

	prompt := enrichPrompt(req.Text)

	imageURL, err := GenerateImage(prompt)
	if err != nil {
		log.Error().Err(err).Msg("image generation failed")
		c.JSON(http.StatusInternalServerError, gin.H{"error": "generation failed"})
		return
	}

	c.JSON(http.StatusOK, generateResponse{ImageURL: imageURL})
}
