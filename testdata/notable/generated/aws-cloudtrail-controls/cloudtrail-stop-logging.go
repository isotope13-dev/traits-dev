package main

import "github.com/aws/aws-sdk-go-v2/service/cloudtrail"

func disable(c *cloudtrail.Client) {
	c.StopLogging(nil, nil)
}
